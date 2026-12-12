# free-search-cli

[![npm](https://img.shields.io/npm/v/free-search-cli)](https://www.npmjs.com/package/free-search-cli)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![engines](https://img.shields.io/badge/keyless%20engines-25-blue)](https://github.com/terry2010/free-search-core)
[![llms.txt](https://img.shields.io/badge/llms.txt-agent--readable-purple)](llms.txt)


Command-line web search with zero API keys — 25 free engines, failure-aware fallback, parallel fan-out.

The CLI twin of the [free-search](https://github.com/terry2010/free-search) flagship — same engine chain, same `free-search` command, pure-terminal packaging. It can also serve as a stdio MCP server via `--mcp`.

## Install

```bash
npm install -g free-search-cli
```

## Use

```bash
free-search "your query"              # fallback-chain search
free-search "your query" --all        # parallel fan-out, consensus-ranked
free-search "your query" --engine bing
free-search --test                    # probe every engine's health right now
free-search --engines                 # list engine ids
free-search --mcp                     # run as stdio MCP server
free-search --fetch <url>           # fetch a page, get clean markdown content
```

## MCP mode

`free-search --mcp` starts a stdio MCP server with three tools — `free_search`, `free_fetch`, `free_search_test` — for any MCP-compatible host. Wire names are env-overridable (`FS_TOOL_SEARCH`/`FS_TOOL_FETCH`/`FS_TOOL_PROBE`).

```json
{ "mcpServers": { "free-search": { "command": "npx", "args": ["-y", "free-search-cli", "--mcp"] } } }
```

For dedicated MCP shells see the family below — `@free-search/mcp` is the canonical one every family plugin wraps.

## Why it exists

- **Zero API keys, zero accounts** — every engine in the chain is free and anonymous
- **Failure-aware fallback** — soft-blocked or rate-limited engines cool down automatically, the chain reorders itself
- **25 engines** — Bing, DuckDuckGo, Baidu-family, independent indexes and more
- **Consensus fan-out** — `--all` queries engines in parallel and ranks URLs seen by multiple engines higher
- **Proxy-aware** — engine traffic honors `HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY`, works in restricted networks with zero extra configuration

## Which package?

The `free-search` command name is claimed by multiple family packages:

- **This package vs flagship `free-search`** — true twins: identical bin code, identical behavior. Installing both is harmless; the last install wins on PATH.
- **`free-mcp-search` also claims `free-search`** but its default is MCP-server-first — if `free-search` with no arguments blocks waiting for JSON-RPC instead of printing help, you got that package. The MCP-immune paths are `args: ["--mcp"]` and `npx -y <package>`.
- **Want a dedicated MCP shell instead?** → `@free-search/mcp` (canonical), `free-mcp-search` (alias), `@websearch/mcp` (`web_*` names).

## Family

- [free-search](https://www.npmjs.com/package/free-search) — flagship CLI + `--mcp` (same command, true twin)
- [free-search-core](https://www.npmjs.com/package/free-search-core) — the engine chain library everything here is built on
- [@free-search/mcp](https://www.npmjs.com/package/@free-search/mcp) — canonical MCP shell (all family plugins wrap it)
- [free-mcp-search](https://www.npmjs.com/package/free-mcp-search) — unscoped MCP shell alias
- [@websearch/mcp](https://www.npmjs.com/package/@websearch/mcp) — MCP shell with `web_*` tool names
- [free-web-search](https://www.npmjs.com/package/free-web-search) / [@websearch/cli](https://www.npmjs.com/package/@websearch/cli) — CLI twins
- [kilo-free-search](https://www.npmjs.com/package/kilo-free-search) / [opencode-free-search](https://www.npmjs.com/package/opencode-free-search) / [pi-free-search](https://www.npmjs.com/package/pi-free-search) — native in-process plugins
- Host plugins: [claude-free-search](https://github.com/terry2010/claude-free-search) (Claude Code + Codex/Grok marketplaces), copilot/junie/cline/cursor/vibe-free-search on GitHub

## License

MIT
