# Fleet Tire Maintenance Control

A scaffold project for a truck fleet tire maintenance control system, built with .NET and Angular.

**Purpose:** this repository is a study project for learning how Claude Code is structured: `CLAUDE.md` files, `.claude/` rules, skills, agents, and hooks. The application itself is intentionally minimal. There is no domain model yet.

## Structure

```
.
├── backend/          ASP.NET Core Web API (.NET 11) + xUnit tests
├── frontend/         Angular 19 SPA
├── .claude/          Project-level Claude Code configuration
├── CLAUDE.md         Shared instructions for Claude Code (committed)
├── CLAUDE.local.md   Personal, machine-specific notes (git-ignored)
└── .gitignore
```

## Getting started

Backend (from `backend/`):

```bash
dotnet build
dotnet run --project src/FleetTire.Api
dotnet test
```

Frontend (from `frontend/`):

```bash
npm install
npx ng serve
npx ng test --watch=false --browsers=ChromeHeadless
```

## Claude Code configuration

- `CLAUDE.md`: project guidance loaded at the start of every session.
- `CLAUDE.local.md`: personal notes for this machine only; git-ignored.
- `.claude/rules/`: standing rules loaded automatically.
- `.claude/skills/`: reusable task workflows.
- `.claude/agents/`: specialized subagents.
- `.claude/hooks/`: scripts run on Claude Code events, registered in `.claude/settings.json`.

Each `.claude/` subfolder has a README describing its file format.
