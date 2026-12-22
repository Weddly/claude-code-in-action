#!/usr/bin/env node
// PreToolUse hook: finds secrets in a shell command before it runs and
// replaces them with a placeholder. Reads the hook payload from stdin.
// Exit 0 = pass (optionally with a JSON decision on stdout). Never blocks silently.

const fs = require("fs");

const PATTERNS = [
  { name: "AWS access key ID", re: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/g },
  { name: "GitHub token", re: /\b(gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{22,})\b/g },
  { name: "Anthropic API key", re: /\bsk-ant-[A-Za-z0-9_-]{20,}\b/g },
  { name: "OpenAI-style API key", re: /\bsk-[A-Za-z0-9]{20,}\b/g },
  { name: "Slack token", re: /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/g },
  { name: "Google API key", re: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { name: "Private key block", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g },
  { name: "Bearer token", re: /\bBearer\s+[A-Za-z0-9._~+/=-]{16,}/g, keepPrefix: "Bearer " },
  {
    name: "Credential assignment",
    re: /((?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret|connectionstring)\s*[=:]\s*)(?:"[^"]+"|'[^']+'|[^\s"';&|]+)/gi,
    keepGroup: 1,
  },
];

function redact(command) {
  const found = [];
  let out = command;
  for (const p of PATTERNS) {
    out = out.replace(p.re, (match, group1) => {
      found.push(p.name);
      if (p.keepGroup) return group1 + "[REDACTED]";
      if (p.keepPrefix) return p.keepPrefix + "[REDACTED]";
      return "[REDACTED]";
    });
  }
  return { out, found: [...new Set(found)] };
}

function main() {
  let payload;
  try {
    payload = JSON.parse(fs.readFileSync(0, "utf8"));
  } catch {
    process.exit(0); // unreadable payload: do not interfere with the tool
  }

  const input = payload.tool_input || {};
  const updated = { ...input };
  const found = [];

  // Bash/PowerShell use `command`; Monitor's ws mode uses `ws.url`.
  if (typeof input.command === "string") {
    const r = redact(input.command);
    updated.command = r.out;
    found.push(...r.found);
  }
  if (input.ws && typeof input.ws.url === "string") {
    const r = redact(input.ws.url);
    updated.ws = { ...input.ws, url: r.out };
    found.push(...r.found);
  }

  const unique = [...new Set(found)];
  if (unique.length === 0) process.exit(0);
  const out = updated;

  const message =
    `Secret redacted before running the command (${unique.join(", ")}). ` +
    `The secret value was replaced with [REDACTED]. Do not paste real credentials into commands; ` +
    `load them from environment variables or a secrets store instead.`;

  process.stdout.write(
    JSON.stringify({
      systemMessage: message,
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        // "ask" keeps the normal approval prompt, so the user still sees the redacted command.
        permissionDecision: "ask",
        permissionDecisionReason: message,
        updatedInput: out,
      },
    })
  );
  process.exit(0);
}

main();
