# Agents

Each subagent is one Markdown file: `agents/<agent-name>.md`.

```markdown
---
name: <agent-name>
description: <when the main assistant should delegate to this agent>
tools: Read, Grep, Glob, Bash
---

The system prompt for the agent: its role, constraints, and what to report back.
```

Limit `tools` to what the agent needs. A read-only reviewer shouldn't have `Edit` or `Write`.
