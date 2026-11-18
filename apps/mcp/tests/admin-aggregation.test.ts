import { describe, expect, it, vi } from "vitest";
import worker from "../src/index";
import { runAggregation } from "../src/aggregation";
import type { Env } from "../src/create-server";

vi.mock("agents/mcp/server", () => ({ createMcpHandler: vi.fn() }));
vi.mock("../src/aggregation", () => ({ runAggregation: vi.fn() }));

describe("manual aggregation credentials", () => {
  it.each([
    [undefined, "fixture-secret"],
    ["fixture-secret", undefined],
    ["fixture-secret", "different-value"],
    ["fixture-secret", "fixture-secret-extra"],
  ])("rejects missing or invalid credentials", async (configured, provided) => {
    vi.mocked(runAggregation).mockClear();
    const response = await worker.fetch(
      new Request("https://mcp.example/admin/run-aggregation", {
        method: "POST",
        headers: provided ? { "X-Admin-Secret": provided } : {},
      }),
      { MCP_AGGREGATION_ADMIN_SECRET: configured } as Env,
      {} as ExecutionContext,
    );
    expect(response.status).toBe(401);
    expect(runAggregation).not.toHaveBeenCalled();
  });

  it("runs aggregation with the configured credential", async () => {
    vi.mocked(runAggregation).mockClear();
    const response = await worker.fetch(
      new Request("https://mcp.example/admin/run-aggregation", {
        method: "POST",
        headers: { "X-Admin-Secret": "fixture-secret" },
      }),
      {
        MCP_AGGREGATION_ADMIN_SECRET: "fixture-secret",
        DB: { prepare: () => ({ first: async () => null }) },
      } as unknown as Env,
      {} as ExecutionContext,
    );
    expect(response.status).toBe(200);
    expect(runAggregation).toHaveBeenCalledOnce();
  });
});
