---
eyebrow: MCP
headline: Give your agent the ContextQB playbook.
subhead: >-
  Connect a supported client to the library. Check which tools and resources the client exposes and what it actually retrieves.
meta_title: "ContextQB MCP: Guides and Playbooks for Your AI Agent"
meta_description: "Connect your AI coding agent to ContextQB through MCP. Retrieve practical guides, principles, playbooks, audits and prompts inside your workflow."

---

## New to MCP?

[Install ContextQB](/install/) walks you through connecting the free library to the app you use — Cursor, VS Code, Claude Code, Codex, OpenCode, Antigravity, Zed or another app — and through checking that your agent can call it. No account or token is needed. The rest of this page is the reference: what the server exposes and the configuration formats for setting it up by hand.

## What it exposes

The MCP server gives your agent two useful things: readable resources and tools
that return agent-ready instructions. Resources live under the `contextqb://`
scheme:

```
contextqb://principles/<id>
contextqb://playbooks/<id>
contextqb://audits/<id>
contextqb://prompts/<id>
contextqb://guides/<id>
contextqb://briefings/<id>
contextqb://references/<group>
```

**Check one result.** A client can call the tool `get_playbook` with the ID `feature-planning`. A client with resource support can instead read `contextqb://playbooks/feature-planning`. Inspect the operation and returned text. Compare the planning rule with the maintained source and check the revision if available. A displayed address alone does not demonstrate a read.

The server also exposes tools that return structured Markdown:

- `list_principles` / `get_principle`
- `list_playbooks` / `get_playbook`
- `list_audits` / `get_audit_prompt`
- `list_prompts` / `get_prompt`
- `list_guides` / `get_guide`
- `list_briefings` / `get_briefing`
- `list_references` / `get_reference` — the reference tables (tools, models, pricing, setup): neutral, dated facts outside the learning sequence. Every response from the pricing group starts with a notice that prices are a dated reference, not a live quote, to be checked against the provider's official pricing page.
- `get_architecture_principles` — a single combined briefing.
- `generate_audit_instruction` — produce an agent-ready audit instruction by combining a template with a target system.
- `generate_feature_planning_prompt` — generate a feature planning prompt.
- `generate_refactor_plan_prompt` — generate a refactor planning prompt.
- `get_anti_spaghetti_checklist`
- `get_naming_convention_checklist`
- `get_state_management_checklist`

### Community insight tools (token-gated)

These four tools surface anonymized aggregates from the data cooperative.
They require a membership token (see [Pair with the data cooperative](#pair-with-the-data-cooperative) below):

- `community_stack_trends` — language and monorepo distribution
- `community_structure_patterns` — bucketed counts of tree entries, routes, and ADRs
- `community_common_mistakes` — drift-detection pass/fail distribution
- `community_deploy_distribution` — deployment platform mix

Until at least 30 different projects have contributed to a topic, these tools return “Insufficient data.” That threshold protects individual projects; see [Privacy & Telemetry](/privacy/telemetry).

## Fastest setup

The hosted server at `https://mcp.contextqb.com/mcp` requires no install. For install links and step-by-step checks, use [Install ContextQB](/install/). To configure by hand, add the configuration for your tool, restart it, and the corpus is available to your agent. These snippets carry no token; they give your agent every methodology tool. For app-specific settings, see the [MCP client configuration reference](contextqb://references/setup#mcp-clients).

### Cursor

Add to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "contextqb": {
      "type": "http",
      "url": "https://mcp.contextqb.com/mcp"
    }
  }
}
```

This is the shape `contextqb mcp setup --client cursor` prints. The former Cursor documentation now shows a Grok Build remote example without `type`; the [Cursor install page](/install/cursor/) uses that form.

### Claude Desktop

Claude can add a remote server natively as a custom connector in its settings. To use the configuration file instead, add this to `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "contextqb": {
      "command": "npx",
      "args": ["mcp-remote", "https://mcp.contextqb.com/mcp"]
    }
  }
}
```

This runs the community `mcp-remote` bridge through `npx`, which downloads its latest version at launch. It is the shape `contextqb mcp setup --client claude` prints.

### Claude Code

Run in any terminal:

```bash
claude mcp add --transport http --scope user contextqb https://mcp.contextqb.com/mcp
```

`--scope user` makes ContextQB available in every project. Without it, Claude Code adds the server to the current project only, for you (local scope). See the [Claude Code install page](/install/claude-code/) for checking it works.

### Devin Desktop (formerly Windsurf) — Cascade agent

**Historical Cascade example.** Devin Local uses the same user file, `~/.config/devin/mcp_config.json`. Do not paste the old configuration there. For Devin Local, follow the [current configuration guide](https://docs.devin.ai/desktop/devin-local/customizations). The example below is for identifying an existing Cascade entry.

```json
{
  "mcpServers": {
    "contextqb": {
      "serverUrl": "https://mcp.contextqb.com/mcp"
    }
  }
}
```

### VS Code (GitHub Copilot)

For a new Copilot configuration, put a `mcpServers` object in `.mcp.json` at the workspace root. Use the server name `contextqb` and set its `url` to `https://mcp.contextqb.com/mcp`. For guided setup, see the [VS Code install page](/install/vscode/). In our earlier test the install link saved to the Local profile. If the server is missing in Copilot, check the migration steps on that page before adding another copy.

For the deprecated Local harness only, the workspace example in `.vscode/mcp.json` uses this shape:

```json
{
  "servers": {
    "contextqb": {
      "type": "http",
      "url": "https://mcp.contextqb.com/mcp"
    }
  }
}
```

Check the [client reference](contextqb://references/setup#mcp-clients) before migrating an existing configuration. Avoid registering the same server twice.

### Other tools

Any MCP client that supports remote HTTP servers can connect to `https://mcp.contextqb.com/mcp`. Use your client's documented way of adding a remote server.

## Pair with the data cooperative

Methodology tools (`list_principles`, `get_audit_prompt`, `get_reference`, etc.) work for everyone with no token. The four `community_*` tools listed above are token-gated and surface aggregate trends from the cooperative.

To enable them, install the CLI (see [/check](/check)) and run:

```bash
contextqb mcp setup --client cursor   # or --client claude; no option prints both
```

The output is a ready-to-paste config snippet with your membership token already filled in, so you can drop it into the same config file the snippets above point at. Keep it out of your repository: the token is yours. The first run of any `contextqb` command, outside CI and unless you opt out, registers your machine and stores a membership token — see [What happens on first run](/check#install) on the `/check` page.

## Try it on a real review

This is an optional practice task. Connecting the library gives your agent ContextQB's guides and checklists; it does not give it a suitable project to review. Choose the task that matches what you have.

**You have a project with screens in code**, such as a web app, desktop app or browser extension whose interface lives in files your agent can read. Open that project in your AI app, preferably in a fresh session that did not build the screens, and ask:

> Use the ContextQB MCP. Call `get_architecture_principles`. Then perform a UI architecture audit on the current repository using the template returned by `get_audit_prompt` with id `ui-architecture`. Produce the full document.

Expect a Markdown report with the audit's ten sections, from an executive summary to a now / next / later plan, naming real files in your project and quoting code. To check it, open two or three files the report quotes and confirm the lines are there and say what the report claims. Treat any finding that does not point at your own files as generic advice. The [worked UI audit example](/examples/ui-architecture-example/) shows the shape of a useful result for an invented project, and the [UI Architecture Audit](contextqb://audits/ui-architecture) says what to do with the findings. The audit reviews structure only; it does not show that a person can use the screens.

**You only have an idea, or no code yet.** There is nothing to audit. Ask for a plan instead:

> Use the ContextQB MCP. Get the playbook with id `feature-planning` and follow it to plan the first feature of the app I describe below. Do not write any code. [Who the app is for, and the one thing it must do first.]

Expect a written brief for a reversible trial or seven sections for consequential work, and no code. Even before there is any app code, your project folder may already hold files such as a README or `AGENTS.md`. Every file path the plan names should either already exist or be marked NEW, and you can ask the agent to confirm that it checked each one. Check that its goal describes what you meant in your own words. If you can't yet say who the app is for and what it must do first, start with [The Mental Model of Your App](contextqb://guides/the-mental-model-of-your-app).

**Your app has no screens**, such as a command-line tool, a background service or an MCP server. The UI audit does not fit. Use the planning prompt above for your next feature, or ask the agent to call `list_audits` and choose an audit that matches, for example `backend-architecture` for a service or `mcp-project` for an MCP server.

## Local setup

Running the MCP server from a local checkout is for contributors working in the ContextQB source repository; there is no published package for running it offline. Use the hosted server above.
