# AGENT MEMORY

Very brief root causes, lessons learned, and reusable preventive rules. Updated after every significant task.

## Preventive Rules

| # | Rule | Source |
|---|---|---|
| M1 | Creating `.cursor/` directory requires `required_permissions: ["all"]` in the sandbox environment — do not assume write access to dot-folders. | Workspace init 2026-04-15 |
| M2 | Shell commands creating many directories should be issued as a single `mkdir -p` with all paths listed — avoids multiple round-trips and partial failures. | Workspace init 2026-04-15 |
| M3 | Workflows and skills can share `.claude/skills/` for cross-tool compatibility between Cursor and Claude Code — avoids file duplication. | Workspace init 2026-04-15 |
| M4 | Agents should be placed in `.cursor/agents/` — both Cursor and Claude Code pick up this location via cross-tool support. | Workspace init 2026-04-15 |

## What Worked

- Parallel `Write` tool calls for generating many shell files reduces total time significantly.
- Reading `package.json`, `App.jsx`, and key pages first gives sufficient context for all documentation phases.

## What Failed

- Interrupting long `mkdir` commands with `required_permissions: ["all"]` due to user cancellation — always confirm scope with user before requesting elevated permissions.
