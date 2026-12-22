# Hooks

Hook scripts live here. Hooks are wired up in `.claude/settings.json` under the `hooks` key, which points at the scripts:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "powershell -File .claude/hooks/<script>.ps1" }
        ]
      }
    ]
  }
}
```

Hooks run automatically on events such as `PreToolUse`, `PostToolUse`, and `Stop`. Use them for deterministic actions, like formatting or blocking a risky command, instead of relying on the model to remember.

Registered hooks:

- `PreToolUse` on `Bash|PowerShell` runs `redact-secrets.js`. It scans the command for secret formats (AWS, GitHub, Anthropic and OpenAI keys, Slack, Google, private key blocks, Bearer tokens, and `password=`/`api_key=` style assignments), replaces each value with `[REDACTED]`, and returns the redacted command with an `ask` decision, so you still approve it.
