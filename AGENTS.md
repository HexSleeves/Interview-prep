# AGENTS.md

Repository-level instructions for AI coding agents working in this repo.

## Default workflow

Use a spec-driven loop:

1. Restate the task in concrete requirements.
2. Identify assumptions and deferred work.
3. Make the smallest working implementation first.
4. Verify with commands, tests, or curl examples.
5. Document trade-offs and next steps.

## Repository context

This repo contains interview preparation material. The existing root project is a Bun-based coding interview harness. Do not replace or restructure it unless explicitly asked.

Liatrio application-modernization practice work lives under:

```text
liatrio-app-mod/
```

## Commands

For the existing root harness:

```bash
bun install
bun run test
bun run typecheck
bun run lint
bun run format:check
```

For the Liatrio app modernization scaffold:

```bash
cd liatrio-app-mod
npm install
npm run dev
npm test
npm run typecheck
```

## Coding rules

- Prefer TypeScript-first solutions.
- Keep HTTP/controller code separate from business logic.
- Keep domain logic testable without a running server.
- Use explicit types for domain state and API payloads.
- Return clear validation, not-found, and conflict errors.
- Optimize for readable MVP code over clever abstractions.
- Avoid adding persistence, auth, or external services unless required by the exercise.

## Interview exercise priorities

For timed exercises:

1. Working MVP.
2. Clean resource model.
3. Correct core business rules.
4. Basic validation and error handling.
5. README/curl proof.
6. Tests if time allows.
7. Production-hardening notes.

## AI usage notes

When using AI tools, keep changes auditable:

- Ask AI to clarify requirements and edge cases before coding.
- Generate boilerplate only after the intended design is clear.
- Review AI-generated code for incorrect assumptions.
- Prefer small patches over full rewrites.
- Record key trade-offs in the README or exercise notes.
