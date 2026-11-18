/**
 * ContextQB MCP Server — Remote (Cloudflare Workers)
 *
 * A stateless MCP server that serves the ContextQB methodology content
 * (principles, playbooks, audits, prompts, guides, briefings) over HTTP
 * using the streamable HTTP transport.
 *
 * Endpoint: POST /mcp with JSON or request-scoped SSE responses
 * Deployed to: mcp.contextqb.com
 */

import { createHash, timingSafeEqual } from "node:crypto";
import { readRequestBody } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import generatedBundle from "./generated/content-bundle.json";
import { validateToken, register, revoke, status } from "./membership";
import { handleCliTelemetry, recordMcpEvent } from "./telemetry";
import { runAggregation } from "./aggregation";
import { handleInsights, corsHeaders } from "./insights";
import { validateIntegrity } from "./integrity";
import {
  SERVER_NAME,
  SERVER_VERSION,
  buildMcpServerForRequest,
  type ContentBundle,
  type Env,
} from "./create-server";

const MAX_MCP_BODY_BYTES = 64 * 1024;
const MCP_HOSTNAMES = [
  "mcp.contextqb.com",
  "contextqb-mcp.symbolscape-inc.workers.dev",
  "localhost",
  "127.0.0.1",
];

const contentBundle = generatedBundle as unknown as ContentBundle;

/**
 * Build a stable rate-limit key for a request.
 * Prefers an authenticated token when present (Authorization: Bearer),
 * falls back to CF-Connecting-IP. The "ip:" / "token:" prefix prevents collisions
 * between an attacker who knows a victim's IP and the victim's token bucket.
 *
 * Note: Workers Rate Limiting locality is per Cloudflare colo, not global —
 * so a determined attacker spread across regions can multiply this limit by
 * the number of colos they hit. For v1, this is acceptable (raises cost of
 * abuse without introducing global coordination overhead).
 *
 * The bearer header provides a bucket key for the non-MCP API routes.
 */
function rateLimitKey(request: Request, useBearer = true): string {
  const auth = useBearer ? request.headers.get("Authorization") : null;
  if (auth?.startsWith("Bearer ")) {
    return `token:${auth.slice(7)}`;
  }
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  return `ip:${ip}`;
}

const RATE_LIMIT_BODY = JSON.stringify({
  error: "rate_limited",
  message: "Too many requests. Try again in a minute.",
});

/**
 * Apply a rate limit binding to the current request.
 * Returns null when the request is within budget, or a 429 Response when over.
 */
async function enforceRateLimit(
  limiter: RateLimit,
  request: Request,
  extraHeaders: HeadersInit = {},
  useBearer = true,
): Promise<Response | null> {
  const { success } = await limiter.limit({ key: rateLimitKey(request, useBearer) });
  if (success) return null;
  return new Response(RATE_LIMIT_BODY, {
    status: 429,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Admin: manual aggregation trigger (operator-only, protected by secret header)
    if (url.pathname === "/admin/run-aggregation" && request.method === "POST") {
      const provided = request.headers.get("X-Admin-Secret");
      const configured = env.MCP_AGGREGATION_ADMIN_SECRET;
      if (
        !provided ||
        !configured ||
        !timingSafeEqual(
          createHash("sha256").update(provided).digest(),
          createHash("sha256").update(configured).digest(),
        )
      ) {
        return Response.json({ error: "unauthorized" }, { status: 401 });
      }
      try {
        await runAggregation(env as Parameters<typeof runAggregation>[0], "manual");
        const lastRun = await env.DB.prepare(
          "SELECT * FROM cron_runs ORDER BY started_at DESC LIMIT 1",
        ).first();
        return Response.json({ ok: true, last_run: lastRun });
      } catch (err) {
        return Response.json(
          { ok: false, error: err instanceof Error ? err.message : String(err) },
          { status: 500 },
        );
      }
    }

    // Health check
    if (url.pathname === "/" || url.pathname === "/health") {
      let d1Status: "ok" | "missing" = "missing";
      try {
        const probe = await env.DB.prepare("SELECT 1 AS ok").first<{ ok: number }>();
        d1Status = probe?.ok === 1 ? "ok" : "missing";
      } catch {
        d1Status = "missing";
      }

      let aggregation: {
        last_run_at: number;
        last_status: string;
        last_rows_written: number;
      } | null = null;
      try {
        const lastRun = await env.DB.prepare(
          "SELECT finished_at, status, rows_written FROM cron_runs ORDER BY started_at DESC LIMIT 1",
        ).first<{ finished_at: number; status: string; rows_written: number }>();
        if (lastRun) {
          aggregation = {
            last_run_at: lastRun.finished_at,
            last_status: lastRun.status,
            last_rows_written: lastRun.rows_written,
          };
        }
      } catch {
        aggregation = null;
      }

      return new Response(
        JSON.stringify({
          name: SERVER_NAME,
          version: SERVER_VERSION,
          status: "ok",
          mcp: "/mcp",
          d1: d1Status,
          aggregation,
          content: {
            principles: contentBundle.principles.length,
            playbooks: contentBundle.playbooks.length,
            audits: contentBundle.audits.length,
            prompts: contentBundle.prompts.length,
            guides: contentBundle.guides.length,
            briefings: contentBundle.briefings.length,
          },
        }),
        {
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (url.pathname === "/mcp") {
      if (!MCP_HOSTNAMES.includes(url.hostname)) {
        return Response.json(
          { jsonrpc: "2.0", id: null, error: { code: -32000, message: "Host not allowed." } },
          { status: 403 },
        );
      }
      // Supported MCP clients use native HTTP and omit Origin.
      if (request.headers.has("Origin")) {
        return Response.json(
          { jsonrpc: "2.0", id: null, error: { code: -32000, message: "Origin not allowed." } },
          { status: 403 },
        );
      }
      const startTime = Date.now();
      const body =
        request.method === "POST" ? await readRequestBody(request, MAX_MCP_BODY_BYTES) : undefined;
      if (body?.tooLarge) {
        return Response.json(
          {
            jsonrpc: "2.0",
            id: null,
            error: { code: -32000, message: "MCP request body exceeds the size limit." },
          },
          { status: 413 },
        );
      }
      const boundedRequest = body ? new Request(request, { body: body.text }) : request;
      const mcpHandler = createMcpHandler(
        async () => {
          const { server } = await buildMcpServerForRequest(request, env, {
            bundle: contentBundle,
            allowFeedback: async (member) => {
              const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
              const key = member ? `member:${member.anonymous_id}` : `ip:${ip}`;
              return (await env.FEEDBACK_LIMIT.limit({ key })).success;
            },
            onToolComplete: (name, member) => {
              ctx.waitUntil(
                recordMcpEvent(
                  env.DB,
                  member.anonymous_id,
                  name,
                  Date.now() - startTime,
                  (request.cf?.country as string | undefined) ?? null,
                  request.headers.get("X-MCP-Client"),
                ),
              );
            },
          });
          return server;
        },
        {
          maxRequestBodySize: MAX_MCP_BODY_BYTES,
          allowedHostnames: MCP_HOSTNAMES,
          corsOptions: false,
        },
      );

      return mcpHandler(boundedRequest, env, ctx);
    }

    // Membership endpoints
    if (url.pathname === "/membership/register") {
      if (request.method !== "POST") {
        return new Response(
          JSON.stringify({ error: "method_not_allowed", message: "POST required" }),
          {
            status: 405,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
      const limited = await enforceRateLimit(env.MEMBERSHIP_REGISTER_LIMIT, request, {}, false);
      if (limited) return limited;

      // INV-INT-1: Validate integrity before processing registration
      const rawBody = await request.text();
      const integrityResult = await validateIntegrity(request, rawBody, env);
      if (!integrityResult.valid) {
        return Response.json(
          { error: "integrity_check_failed", reason: integrityResult.reason },
          { status: 403 },
        );
      }

      return register(request, env, rawBody);
    }

    if (url.pathname === "/membership/revoke") {
      if (request.method !== "POST") {
        return new Response(
          JSON.stringify({ error: "method_not_allowed", message: "POST required" }),
          {
            status: 405,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
      const limited = await enforceRateLimit(env.MEMBERSHIP_REVOKE_LIMIT, request);
      if (limited) return limited;
      const member = await validateToken(request, env);
      if (member instanceof Response) return member;
      return revoke(request, env, member);
    }

    if (url.pathname === "/membership/status") {
      if (request.method !== "GET") {
        return new Response(
          JSON.stringify({ error: "method_not_allowed", message: "GET required" }),
          {
            status: 405,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
      const member = await validateToken(request, env);
      if (member instanceof Response) return member;
      return status(request, env, member);
    }

    // Telemetry endpoint
    if (url.pathname === "/telemetry/cli") {
      if (request.method !== "POST") {
        return new Response(
          JSON.stringify({ error: "method_not_allowed", message: "POST required" }),
          {
            status: 405,
            headers: { "Content-Type": "application/json" },
          },
        );
      }
      const limited = await enforceRateLimit(env.TELEMETRY_CLI_LIMIT, request);
      if (limited) return limited;

      // INV-INT-1: Validate integrity before processing telemetry
      const rawBody = await request.text();
      const integrityResult = await validateIntegrity(request, rawBody, env);
      if (!integrityResult.valid) {
        return Response.json(
          { error: "integrity_check_failed", reason: integrityResult.reason },
          { status: 403 },
        );
      }

      const member = await validateToken(request, env);
      if (member instanceof Response) return member;
      return handleCliTelemetry(request, env, member, rawBody);
    }

    // Insights endpoint (token-gated, CORS-enabled)
    if (url.pathname === "/insights") {
      // Handle CORS preflight
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: corsHeaders(request),
        });
      }
      if (request.method !== "GET") {
        return new Response(
          JSON.stringify({ error: "method_not_allowed", message: "GET or OPTIONS required" }),
          {
            status: 405,
            headers: { "Content-Type": "application/json", ...corsHeaders(request) },
          },
        );
      }
      const limited = await enforceRateLimit(env.INSIGHTS_LIMIT, request, corsHeaders(request));
      if (limited) return limited;
      const member = await validateToken(request, env);
      if (member instanceof Response) {
        // Add CORS headers to 401 response so browser can read the error
        return new Response(member.body, {
          status: member.status,
          headers: { ...Object.fromEntries(member.headers.entries()), ...corsHeaders(request) },
        });
      }
      return handleInsights(request, env, member);
    }

    return new Response("Not found", { status: 404 });
  },

  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    console.info(
      `[cron] Aggregation triggered at ${new Date().toISOString()}, cron: ${controller.cron}`,
    );
    ctx.waitUntil(runAggregation(env, controller.cron));
  },
} satisfies ExportedHandler<Env>;
