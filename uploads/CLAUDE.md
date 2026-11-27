# Claude Guidance

Follow `AGENTS.md` for repository rules, architecture, Git workflow, and verification.

- Keep changes minimal and task-scoped.
- Reproduce bugs or add regression coverage before fixing when practical.
- Do not use Knowledge Graph MCP or require memory reads and writes at task boundaries.
- Use prior-session context only when the task explicitly depends on it.
- Never expose or commit secrets.
