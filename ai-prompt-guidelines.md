# AI Prompt Guidelines for Angular (v21)

This prompt file is a reusable template and checklist to generate Angular code that follows project best-practices, security, and accessibility requirements.

## Quick Summary
- Angular major version: 21
- TypeScript: `strict` mode
- Prefer standalone components, signals-based state, and `OnPush` change detection
- Accessibility: must pass AXE and meet WCAG AA
- Security: never include API keys; use env vars or server-side proxies

## Prompt Template
Use this template when asking an LLM to generate or modify code. Replace bracketed sections.

1) Feature summary (one sentence)
2) Files to create/modify (list paths, inline vs external templates/styles)
3) Type definitions: provide TypeScript interfaces for inputs/outputs
4) Behavior: describe user interactions, edge cases, and error handling
5) Environment: state `Angular v21`, `TypeScript strict`, SSR yes/no
6) Constraints (copy the Angular-specific rules below)
7) Tooling & functions: list any function-call signatures or server APIs the model may call
8) Tests & verification: request unit tests, linting, build steps, and AXE checks
9) Output format: ask for files only and a short changelog per file

## Required Angular-specific Rules (always include)
- Use standalone components (do NOT set `standalone: true` in decorators).
- Use `ChangeDetectionStrategy.OnPush` in components.
- Manage state with `signal()` and `computed()`; avoid `mutate()`.
- Use `input()` and `output()` functions for bindings, not decorators.
- Put host bindings in the `host` object of the decorator (no `@HostBinding`/`@HostListener`).
- Use `NgOptimizedImage` for static images (avoid base64 inline images).
- Prefer inline templates for small components; otherwise use relative paths.
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf/*ngFor/*ngSwitch`.
- Do not use `ngClass`/`ngStyle`; use `[class]` / `[style]` bindings.
- Prefer Reactive Forms.
- Use `inject()` for DI in services; `providedIn: 'root'` for singletons.

## Security & Secrets
- Never put API keys or secrets in generated source files.
- For client-side features, prefer Firebase AI Logic or server-side proxy to call model APIs.
- If server-side, use environment variables or a secrets manager for credentials.

## Determinism & Schema
- For structured outputs (e.g., JSON or AST), require strict JSON schema and low temperature.
- Ask the model to validate its output against the schema before returning.

## Verification Checklist (post-generation)
- `npm run build` or `ng build` — TypeScript compile passes.
- `npm run lint` — linter passes.
- `npm test` — unit tests run and pass.
- Run AXE accessibility checks (`axe-core`, `cypress-axe`, or similar) — zero critical violations.
- Manual review: confirm no secrets, good ARIA, focus order, color contrast.

## Example Prompt (concise)
Implement a `TodoList` feature.
- Files: `src/app/todo/todo-list.component.ts` (standalone, inline template), `src/app/todo/todo.service.ts` (providedIn: 'root').
- Types: `Todo { id:string; title:string; completed:boolean; createdAt:string }`.
- Behavior: list todos from `TodoService.getSignal()`, toggle, add, remove.
- Constraints: Angular v21, TypeScript strict, signals for state, `OnPush`, `input()`/`output()`, native `@for`, include unit tests and AXE checks.
- Output: full file contents, unit tests, and shell commands to build/lint/test/axe.

## How to Use
- Copy this file into the repo and include it as context when using an LLM to generate code.
- Prefer stepwise code generation: request one component/service at a time and include unit tests.

---
File created by automated MCP audit tooling.
