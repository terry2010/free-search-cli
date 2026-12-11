#!/usr/bin/env node
// Thin shell: the implementation lives in free-search-core (runCli).
import { runCli } from "free-search-core";

process.exitCode = await runCli(process.argv.slice(2), { progname: "free-search", searchToolName: process.env.FS_TOOL_SEARCH || "free_search", fetchToolName: process.env.FS_TOOL_FETCH || "free_fetch", probeToolName: process.env.FS_TOOL_PROBE || "free_search_test" });
