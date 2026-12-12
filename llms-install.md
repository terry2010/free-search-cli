# Install free-search-cli (agent guide)

Keyless CLI web search — 25 engines, no API keys, no accounts. Also serves MCP over stdio via `--mcp`.

## Step 1 — check Node.js

```bash
node --version   # needs >= 20
```

If missing or too old, tell the user to install Node.js 20+ and stop.

## Step 2 — install and smoke-test

```bash
npm install -g free-search-cli
free-search --engines | head -5    # prints engine ids — success
```

First global install may take 30-60s. A live query smoke test:

```bash
free-search "nodejs release notes" --max-results 3
```

Any results (even from a fallback engine) = success. Soft-blocked engines are normal — the fallback chain handles them.

## Step 3 — optional: use as an MCP server

If the host needs MCP tools rather than CLI calls:

```json
{ "mcpServers": { "free-search": { "command": "npx", "args": ["-y", "free-search-cli", "--mcp"] } } }
```

This exposes `free_search` / `free_fetch` / `free_search_test` (env-overridable via `FS_TOOL_SEARCH`/`FS_TOOL_FETCH`/`FS_TOOL_PROBE`).

**Prefer the dedicated shells for MCP**: `@free-search/mcp` is the canonical shell every family plugin wraps (`npx -y @free-search/mcp`). Use this package's `--mcp` only when the CLI is already installed or a minimal footprint matters.

## Which package? (name collision notice)

`free-search` is claimed by several family packages:

- `free-search-cli` (this) and flagship `free-search` — identical `free-search` command, true twins
- `free-mcp-search` — also claims `free-search` but defaults to MCP-server-first; if bare `free-search` blocks instead of printing help, that is what got installed
- MCP-immune config: `args: ["--mcp"]` or `npx -y <package>`

## Troubleshooting

- `free-search: command not found` → global install didn't finish or PATH lacks npm global bin; retry `npm install -g free-search-cli` or use `npx -y free-search-cli "query"`
- All engines fail → check proxy env (`HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` are honored); run `free-search --test` for per-engine health
- Want the debug evidence log → `~/.free-search/config.json` with `{"debugLog": true}` writes JSONL logs (server-side only, never affects results)
