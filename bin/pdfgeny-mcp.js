#!/usr/bin/env node
// Stdio bridge to the hosted PDFGeny MCP server (https://pdfgeny.com/mcp) for clients that only run local servers.
// Set PDFGENY_API_KEY to send your key; without it the agent can still create an account with create_account.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const url = process.env.PDFGENY_MCP_URL || "https://pdfgeny.com/mcp";
const args = [url, "--transport", "http-only"];
if (process.env.PDFGENY_API_KEY) args.push("--header", `Authorization: Bearer ${process.env.PDFGENY_API_KEY}`);

const pkgDir = path.dirname(require.resolve("mcp-remote/package.json"));
const bin = require("mcp-remote/package.json").bin;
const entry = path.join(pkgDir, typeof bin === "string" ? bin : bin["mcp-remote"]);
const child = spawn(process.execPath, [entry, ...args], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
