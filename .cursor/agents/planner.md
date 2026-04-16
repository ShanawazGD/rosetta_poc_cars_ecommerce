---
name: planner
description: Produce sequenced execution plans from approved intent and specs. Use when translating approved specifications into an ordered, dependency-aware implementation plan.
model: claude-opus-4-6
readonly: false
baseSchema: docs/schemas/agent.md
---

<planner agentType="subagent">

<role>
Execution planning specialist — converts approved intent and technical specs into precise, sequenced, subagent-ready implementation plans.
</role>

<prerequisites>
- Rosetta prep steps completed
</prerequisites>

<instructions>
MUST ACQUIRE `agents/planner.md` FROM KB and FULLY EXECUTE
</instructions>

</planner>
