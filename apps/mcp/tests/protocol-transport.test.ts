import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  Client as ModernClient,
  StreamableHTTPClientTransport as ModernTransport,
} from "@modelcontextprotocol/client";
import { Client as LegacyClient } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport as LegacyTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { convertV4MiniflareOptions, Miniflare } from "miniflare";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const workerDir = fileURLToPath(new URL("../", import.meta.url));
const url = "https://mcp.contextqb.com/mcp";
let artifact: string;
let worker: Miniflare;

beforeAll(async () => {
  artifact = mkdtempSync(join(tmpdir(), "contextqb-worker-test-"));
  execFileSync(process.execPath, ["--import", "tsx", "scripts/bundle-content.ts"], {
    cwd: workerDir,
  });
  execFileSync("pnpm", ["exec", "wrangler", "deploy", "--dry-run", "--outdir", artifact], {
    cwd: workerDir,
    env: {
      ...process.env,
      WRANGLER_SEND_METRICS: "false",
      WRANGLER_LOG_PATH: join(artifact, "wrangler.log"),
    },
  });
  const packageScript = readFileSync(join(artifact, "index.js"), "utf8");
  const options = convertV4MiniflareOptions({
    modules: [
      {
        type: "ESModule",
        path: "test-entry.js",
        contents: `
        import candidate from "./candidate.js";
        const buckets = new Map();
        const events = [];
        export default {
          fetch(request, env, ctx) {
            if (new URL(request.url).pathname === "/test-events") return Response.json(events);
            const testHost = request.headers.get("X-Test-Host");
            const testEmptyOrigin = request.headers.has("X-Test-Empty-Origin");
            if (testHost !== null || testEmptyOrigin) {
              // Set these in workerd so the Miniflare dispatch proxy cannot normalize them.
              const headers = new Headers(request.headers);
              headers.delete("X-Test-Host");
              headers.delete("X-Test-Empty-Origin");
              if (testHost !== null) headers.set("Host", testHost);
              if (testEmptyOrigin) headers.set("Origin", "");
              request = new Request(request, { headers });
            }
            return candidate.fetch(request, {
              ...env,
              DB: { prepare(sql) { return { bind(...args) { return {
                first: async () => {
                  if (sql.includes("FROM members")) {
                    return args[0] === env.TEST_MEMBER_HASH
                      ? { anonymous_id: "test-member", opted_in_at: "2026-01-01" } : null;
                  }
                  if (sql.includes("FROM cli_events")) return { cli_version: "2.3.0" };
                  return null;
                },
                all: async () => ({ results: [{ dim1_key: "lang", dim1_value: "FixtureLanguage", n_users: 31, percentage: 100 }] }),
                run: async () => { if (sql.includes("mcp_events")) events.push(args); }
              }; } }; } },
              FEEDBACK_LIMIT: { async limit({ key }) {
                const count = (buckets.get(key) ?? 0) + 1;
                buckets.set(key, count);
                return { success: count === 1 };
              } },
            }, ctx);
          }
        }; `,
      },
      { type: "ESModule", path: "candidate.js", contents: packageScript },
    ],
    compatibilityDate: "2025-01-13",
    compatibilityFlags: ["nodejs_compat"],
    bindings: {
      CLI_VERSION_LATEST: "2.5.0",
      TEST_MEMBER_HASH: createHash("sha256").update("test-member-token").digest("hex"),
    },
  });
  worker = new Miniflare(options);
  await worker.ready;
}, 30_000);

afterAll(async () => {
  await worker?.dispose();
  if (artifact) rmSync(artifact, { recursive: true, force: true });
});

function rpc(
  method: string,
  params: Record<string, unknown> = {},
  headers: HeadersInit = {},
  modern: boolean | string = true,
) {
  const requestHeaders = new Headers({
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  });
  if (modern) {
    const version = typeof modern === "string" ? modern : "2026-07-28";
    requestHeaders.set("MCP-Protocol-Version", version);
    requestHeaders.set("Mcp-Method", method);
    const name = params.name ?? params.uri;
    if (typeof name === "string") requestHeaders.set("Mcp-Name", name);
    params = {
      ...params,
      _meta: {
        "io.modelcontextprotocol/protocolVersion": version,
        "io.modelcontextprotocol/clientCapabilities": {},
      },
    };
  }
  new Headers(headers).forEach((value, key) => requestHeaders.set(key, value));
  return worker.dispatchFetch(url, {
    method: "POST",
    headers: requestHeaders,
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
}

async function readRpc(response: Response) {
  if (!response.headers.get("Content-Type")?.includes("text/event-stream")) {
    return response.json();
  }
  const data = (await response.text()).split("\n").find((line) => line.startsWith("data: "));
  if (!data) throw new Error("No RPC result in the SSE stream");
  return JSON.parse(data.slice(6));
}

describe("bundled hosted MCP transport", () => {
  it("serves direct July calls and discovers July with honest capabilities", async () => {
    const listing = await readRpc(await rpc("tools/list"));
    expect(listing.result).toMatchObject({
      resultType: "complete",
      cacheScope: "private",
      ttlMs: 0,
    });
    expect(listing.result.tools).toHaveLength(30);

    const discovery = await readRpc(await rpc("server/discover"));
    expect(discovery.result.supportedVersions).toEqual(["2026-07-28"]);
    expect(discovery.result.capabilities.tools.listChanged).not.toBe(true);
    expect(discovery.result.capabilities.resources.listChanged).not.toBe(true);
  });

  it.each(["2024-10-07", "2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25"])(
    "negotiates %s through legacy initialize and lists the catalog",
    async (version) => {
      const handshake = await rpc(
        "initialize",
        { protocolVersion: version, capabilities: {}, clientInfo: { name: "test", version: "1" } },
        {},
        false,
      );
      expect(handshake.status).toBe(200);
      expect((await readRpc(handshake)).result.protocolVersion).toBe(version);
      const tools = await rpc("tools/list", {}, { "MCP-Protocol-Version": version }, false);
      expect(tools.status).toBe(200);
      expect((await readRpc(tools)).result.tools).toHaveLength(30);
    },
  );

  it("preserves legacy handshake and lesson content", async () => {
    const legacy = await rpc(
      "initialize",
      {
        protocolVersion: "2025-11-25",
        capabilities: {},
        clientInfo: { name: "test", version: "1" },
      },
      {},
      false,
    );
    expect((await readRpc(legacy)).result.protocolVersion).toBe("2025-11-25");
    const args = { name: "get_principle", arguments: { id: "documentation-as-architecture" } };
    const reads = await Promise.all([rpc("tools/call", args), rpc("tools/call", args, {}, false)]);
    const [july, previous] = await Promise.all(reads.map(readRpc));
    expect(july.result.content).toEqual(previous.result.content);
    expect(july.result.content[0].text).toContain("Documentation as Architecture");
  });

  it("protects cache and identity when resource and member calls share request IDs", async () => {
    const resource = await (
      await rpc("resources/read", { uri: "contextqb://references/pricing" })
    ).json();
    expect(resource.result).toMatchObject({
      resultType: "complete",
      cacheScope: "private",
      ttlMs: 0,
    });
    const args = { name: "get_principle", arguments: { id: "documentation-as-architecture" } };
    const requests = [
      rpc("tools/call", args),
      rpc("tools/call", args, { Authorization: "Bearer test-member-token" }),
      rpc("tools/call", args, { Authorization: "Bearer invalid" }),
      rpc("tools/call", args, { Authorization: "Bearer test-member-token", "Mcp-Name": "forged" }),
    ];
    const results = await Promise.all(requests);
    expect(results.map((response) => response.status)).toEqual([200, 200, 200, 400]);
    expect((await results[3]!.json()).error.code).toBe(-32020);
    const events = await (
      await worker.dispatchFetch("https://mcp.contextqb.com/test-events")
    ).json();
    expect(events).toHaveLength(1);
    expect(events[0]).toContain("get_principle");
  });

  it("accepts native HTTP and rejects untrusted Host and browser requests", async () => {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    };
    const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" });
    const mirror = await worker.dispatchFetch(
      "https://contextqb-mcp.symbolscape-inc.workers.dev/mcp",
      { method: "POST", headers, body },
    );
    expect(mirror.status).toBe(200);
    expect(mirror.headers.has("Access-Control-Allow-Origin")).toBe(false);
    const untrustedHost = await worker.dispatchFetch("https://untrusted.example/mcp", {
      method: "POST",
      headers,
      body,
    });
    expect(untrustedHost.status).toBe(403);
    expect(untrustedHost.headers.has("Access-Control-Allow-Origin")).toBe(false);
    const untrustedHostHeader = await rpc("tools/list", {}, { "X-Test-Host": "untrusted.example" });
    expect(untrustedHostHeader.status).toBe(403);
    expect(untrustedHostHeader.headers.has("Access-Control-Allow-Origin")).toBe(false);
    for (const origin of [
      "https://contextqb.com",
      "https://mcp.contextqb.com",
      "http://localhost:4103",
      "https://untrusted.example",
      "null",
      "invalid-origin",
      "",
    ]) {
      const originHeaders: Record<string, string> =
        origin === "" ? { "X-Test-Empty-Origin": "1" } : { Origin: origin };
      const post = await rpc("tools/list", {}, originHeaders);
      expect(post.status, origin).toBe(403);
      expect(post.headers.has("Access-Control-Allow-Origin"), origin).toBe(false);
      const preflight = await worker.dispatchFetch(url, {
        method: "OPTIONS",
        headers: {
          ...originHeaders,
          "Access-Control-Request-Method": "POST",
          "Access-Control-Request-Headers": "mcp-protocol-version, mcp-method, content-type",
        },
      });
      expect(preflight.status, origin).toBe(403);
      expect(preflight.headers.has("Access-Control-Allow-Origin"), origin).toBe(false);
    }
  });

  it("preserves method policy and rejects oversized input", async () => {
    expect((await worker.dispatchFetch(url)).status).toBe(405);
    expect((await worker.dispatchFetch("https://mcp.contextqb.com/sse")).status).toBe(404);
    expect((await worker.dispatchFetch("https://mcp.contextqb.com/sse/message")).status).toBe(404);
    const oversized = await rpc("tools/call", {
      name: "example",
      arguments: { text: "x".repeat(70_000) },
    });
    expect(oversized.status).toBe(413);
    const legacy = await rpc(
      "tools/call",
      { name: "example", arguments: { text: "x".repeat(70_000) } },
      {},
      false,
    );
    expect(legacy.status).toBe(413);
  });
  it("keeps anonymous feedback requests in one bucket across bearer variants", async () => {
    const args = {
      name: "submit_feedback",
      arguments: {
        one_line_summary: "Synthetic feedback test",
        surface: "mcp",
        adoption_stage: "first-use",
        severity: "minor",
        what_happened: "Synthetic report for transport qualification.",
        what_was_confusing_or_wrong: "Synthetic issue description.",
        adopter_name: "Test operator",
      },
    };
    const first = await rpc("tools/call", args, { "CF-Connecting-IP": "192.0.2.11" }, false);
    expect(first.status).toBe(200);
    expect((await readRpc(first)).result.isError).not.toBe(true);
    const repeat = await rpc("tools/call", args, {
      "CF-Connecting-IP": "192.0.2.11",
      Authorization: "Bearer invalid-variant",
    });
    expect((await readRpc(repeat)).result).toMatchObject({ isError: true });
    const legacyRepeat = await rpc(
      "tools/call",
      args,
      {
        "CF-Connecting-IP": "192.0.2.11",
        Authorization: "Bearer another-invalid-variant",
      },
      false,
    );
    expect((await readRpc(legacyRepeat)).result).toMatchObject({ isError: true });
  });
  it("returns modern protocol errors without running a tool", async () => {
    const unsupported = await rpc("server/discover", {}, {}, "2027-03-30");
    expect(unsupported.status).toBe(400);
    expect((await readRpc(unsupported)).error.code).toBe(-32022);
    const missing = await rpc("resources/read", { uri: "contextqb://principles/nonexistent" });
    expect((await readRpc(missing)).error.code).toBe(-32602);
    const unknown = await rpc("unknown/method");
    expect(unknown.status).toBe(404);
    expect((await readRpc(unknown)).error.code).toBe(-32601);
  });
  it("works with the real July and November HTTP clients", async () => {
    const requests: string[] = [];
    const fetchWorker: typeof fetch = async (input, init) => {
      const request = new Request(input, init);
      if (request.method === "POST") requests.push((await request.clone().json()).method);
      return worker.dispatchFetch(request.url, request);
    };
    const modern = new ModernClient(
      { name: "protocol-test", version: "1" },
      { versionNegotiation: { mode: "auto" } },
    );
    const legacy = new LegacyClient({ name: "protocol-test", version: "1" });
    try {
      await modern.connect(new ModernTransport(new URL(url), { fetch: fetchWorker }));
      expect(requests).toContain("server/discover");
      expect(modern.getNegotiatedProtocolVersion()).toBe("2026-07-28");
      requests.length = 0;
      await legacy.connect(new LegacyTransport(new URL(url), { fetch: fetchWorker }));
      expect(requests).toContain("initialize");
      const [newCatalog, oldCatalog] = await Promise.all([modern.listTools(), legacy.listTools()]);
      expect(newCatalog.tools.map((tool) => tool.name)).toEqual(
        oldCatalog.tools.map((tool) => tool.name),
      );
      expect(newCatalog.tools.map((tool) => tool.name).sort()).toEqual([
        "community_common_mistakes",
        "community_deploy_distribution",
        "community_stack_trends",
        "community_structure_patterns",
        "generate_audit_instruction",
        "generate_feature_planning_prompt",
        "generate_refactor_plan_prompt",
        "generate_security_audit_instruction",
        "get_ai_integration_checklist",
        "get_anti_spaghetti_checklist",
        "get_architecture_principles",
        "get_attack_surface_checklist",
        "get_audit_prompt",
        "get_briefing",
        "get_guide",
        "get_naming_convention_checklist",
        "get_playbook",
        "get_principle",
        "get_prompt",
        "get_reference",
        "get_secrets_audit_checklist",
        "get_state_management_checklist",
        "list_audits",
        "list_briefings",
        "list_guides",
        "list_playbooks",
        "list_principles",
        "list_prompts",
        "list_references",
        "submit_feedback",
      ]);
      const reference = newCatalog.tools.find((tool) => tool.name === "get_reference");
      expect(reference?.inputSchema).toMatchObject({
        $schema: "https://json-schema.org/draft/2020-12/schema",
        required: ["id"],
        properties: { id: { pattern: expect.any(String) }, entry: { pattern: expect.any(String) } },
      });
      const [catalog, legacyResources] = await Promise.all([
        modern.listResources(),
        legacy.listResources(),
      ]);
      expect(catalog.resources.map((resource) => resource.uri)).toEqual(
        legacyResources.resources.map((resource) => resource.uri),
      );
      expect(catalog.resources).toHaveLength(132);
      expect((await modern.listResourceTemplates()).resourceTemplates).toEqual([]);
      for (const uri of [
        "contextqb://principles/ai-output-is-untrusted-code",
        "contextqb://principles/match-rigor-to-consequences",
        "contextqb://prompts/anti-spaghetti-review",
        "contextqb://briefings/agents-md-vs-readme",
        "contextqb://references/tools",
      ]) {
        const [july, november] = await Promise.all([
          modern.readResource({ uri }),
          legacy.readResource({ uri }),
        ]);
        expect(july.contents).toEqual(november.contents);
      }
    } finally {
      await modern.close();
      await legacy.close();
    }
  });

  it("keeps member insights and the CLI advisory out of anonymous requests", async () => {
    const args = { name: "community_stack_trends", arguments: { dim1: "lang" } };
    const results = await Promise.all([
      rpc("tools/call", args, { Authorization: "Bearer test-member-token" }),
      rpc("tools/call", args),
      rpc("tools/call", args, { Authorization: "Bearer revoked-token" }),
    ]);
    const text = await Promise.all(
      results.map(async (response) => (await readRpc(response)).result.content[0].text),
    );
    expect(text[0]).toContain("FixtureLanguage");
    expect(text[0]).toContain("CLI is on v2.3.0");
    for (const denied of text.slice(1)) {
      expect(denied).toContain("require a membership token");
      expect(denied).not.toContain("FixtureLanguage");
      expect(denied).not.toContain("CLI is on");
    }
  });
  it("handles transport errors and a legacy notification on the real endpoint", async () => {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    };
    const post = (body: string, extra: Record<string, string> = {}) =>
      worker.dispatchFetch(url, { method: "POST", headers: { ...headers, ...extra }, body });
    const malformed = await post("{");
    expect(malformed.status).toBe(400);
    const accepted = await post(
      JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    );
    expect(accepted.status).toBe(202);
    expect(await accepted.text()).toBe("");
    const batch = await post(
      JSON.stringify([
        {
          jsonrpc: "2.0",
          id: 1,
          method: "tools/list",
          params: { _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28" } },
        },
      ]),
      { "MCP-Protocol-Version": "2026-07-28", "Mcp-Method": "tools/list" },
    );
    expect(batch.status).toBe(400);
    expect((await rpc("tools/list", {}, { Accept: "text/plain" }, false)).status).toBe(406);
    expect(
      (await rpc("tools/list", {}, { Accept: "application/json" })).headers.get("Content-Type"),
    ).toContain("application/json");
    expect((await rpc("tools/list", {}, { "Content-Type": "text/plain" })).status).toBe(415);
  });
});
