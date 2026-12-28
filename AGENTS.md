# AGENTS.md

Entry point for AI agents in this repository. It orchestrates every task; it does not replace the skills it points to. Read it before any task that could change files.

**Requires:** Superpowers (7.1 or later), Ponytail, Impeccable (4.x, flow checked against 4.13). If a required skill is missing or fails to load, stop and say which step you cannot perform.

This is a clean rebuild. Do not look for, clone or ask about any previous version of the app. This repository's documents are the only source of truth.

## 0. Authority order

1. §9 "Never relax" always wins.
2. This file governs process limits: subagents, git, cost and checkpoints.
3. Each skill's `SKILL.md` governs how that skill works internally. If it contradicts this file on anything outside point 2, follow the skill and tell the human.
4. Between skills: Superpowers (process) > Impeccable (design, UI only) > Ponytail (code size; never at the expense of §9).

## 1. Where information lives

| File | Holds | Read when |
| --- | --- | --- |
| `PRODUCT_SPEC.md` | Task IDs, requirements, progress | Every task |
| `PROJECT_OVERVIEW.md` | Goal, users, how it works | First task of a session |
| `ARCHITECTURE.md` | Modules and how they connect | Code, dependencies, cloud |
| `DATA_MODEL.md` | Entities, relations, schema | Data, repositories, migrations, backup |
| `README.md` | What it is and how to run it | Setup and commands |
| `apps/*/PRODUCT.md`, `apps/*/DESIGN.md` | Per-app UX context and visual system | UI work |

Read only what the task needs. Each fact lives in one file; link instead of copying. If a task changes a fact, update its file in the same diff. If two files disagree, or a file disagrees with the code, stop and ask. Some files are created later: `PROJECT_OVERVIEW.md` and each `PRODUCT.md` in P0-2, `DESIGN.md` in UI-1, `DATA_MODEL.md` in DB-1. Before that, do not create them early or treat their absence as an error.

## 2. Orchestration

For every task:

1. **Pick.** Work on the ID the human names. If none, propose the first unchecked ID whose dependencies are done, and wait.
2. **Check.** Read the files from §1. Check what already exists. If the ID depends on unfinished work, say so before starting.
3. **Size.** State the size in one line. The human can override it. Move up if the work grows.
4. **Route.** Follow the path for that size, adding the rows below that apply.
5. **Close.** Report (§5, step 8) and stop. Never chain into the next ID.

| Size | Examples | Path |
| --- | --- | --- |
| **Trivial** | Typo, copy, one-line config | Show the change, wait for OK, edit, verify. |
| **Small** | Bug fix or bounded change in one module | Root cause if it is a bug, short design in chat, OK, test first, verify. |
| **Feature** | A `PRODUCT_SPEC.md` ID, a schema change, auth, backup, cloud | §5. |

| Task touches | Add |
| --- | --- |
| UI (`UI-*` and any screen) | §7 |
| Calculations, validation, data | §6, `DATA_MODEL.md` |
| Cloud (`DB-0`, `DB-4`, `DB-5`, `F*`, `G*`) | Read current docs for the provider selected in DB-0, enforce the $0 budget, and ask before any cloud change |
| Manual account setup (`DB-0`) | Give the human the steps; do not do it for them |

Questions and read-only analysis need no process.

## 3. Subagents

You write all code, tests and docs yourself, inline. Do not ask which execution mode to use.

Subagents are allowed only when read-only: exploring the code, Superpowers' builder check on a design, and fresh reviews of a diff or UI. They never edit files, run migrations, touch git or cloud resources, or delegate further. Verify their findings before acting on them.

This includes skills that ship their own subagents: if an Impeccable role writes files (assets, documentation), do that work inline.

Never use `subagent-driven-development` or implementation subagents. When a plan is ready, choose Native execution (`executing-plans`).

## 4. Checkpoints

`executing-plans` runs a whole plan without stopping, so control scope through the plan:

- One plan per `PRODUCT_SPEC.md` ID. Split an ID that does not fit in one reviewable diff.
- The human reads and approves the saved plan before execution.
- Stop and ask before anything destructive, any cloud change, or any new dependency or service.

## 5. Flow for a feature

1. Do §2 steps 1 to 4.
2. `superpowers:brainstorming`. Do not re-ask what the project files answer.
3. UI involved: run `/impeccable shape` inside this design step (§7). Produce **one** design, not two.
4. Save the design in `docs/superpowers/specs/` and wait for OK.
5. `superpowers:writing-plans`. Save in `docs/superpowers/plans/` and wait for OK.
6. `superpowers:executing-plans` with `superpowers:test-driven-development` and `ponytail` (full). UI involved: close with the passes in §7.
7. `superpowers:requesting-code-review`, then `superpowers:verification-before-completion`. Do not duplicate a final review that `executing-plans` already ran on the same diff.
8. Report in Spanish: what changed, how it was verified, what was not verified. Propose marking the ID `[x]`; the human marks it after testing on a phone (or in the browser for admin).

**Bugs:** always start with `superpowers:systematic-debugging`. Open a design only if the root cause requires structural change.

## 6. Tests

Required for calculations, validation, repositories, migrations, data transformations, backup and restore, access policies, and anything prone to regression. Run the whole suite, not only the file you touched. Report every failure, including ones you did not cause.

## 7. Impeccable

One skill, invoked as `/impeccable <command> [target]` (`$impeccable` in Codex). Let the skill load its own context and references; do not copy its rules here.

**Setup** (ask first): `npx impeccable install` in the project, then `/impeccable init` once per app. Update only between phases, with `npx impeccable update`.

| App | `## Platform` in PRODUCT.md | Notes |
| --- | --- | --- |
| `apps/mobile` | `android` | Native guidance (Material 3). |
| `apps/admin` | `web` | Also run `/impeccable hooks on`. |

`init` detects the platform. Confirm it is right for the app, and always name the app or file as the target so the context of one app does not leak into the other.

**When to use each command:**

| Moment | Command |
| --- | --- |
| Start of a UI phase | `doctor` (report first, repair only if the human asks) |
| First visual direction (`UI-1`) | `shape`; the human chooses the direction. Brief: dark theme, purple and acid green |
| After the first real components exist | `document` to write `DESIGN.md` |
| New screen or flow | `shape` |
| Before closing a UI feature | `critique`, then `polish` |
| Before closing a phase, or after forms, data entry, sync or errors | `audit`, `harden` |
| Specific problem | `layout`, `typeset`, `clarify`, `adapt`, `onboard`, `optimize` |

Do not use `craft` (deprecated; just describe the screen).

**Rules:**

- The visual direction is decided once. Later screens extend `DESIGN.md`. Never redesign without being asked.
- App screens are designed in code; do not generate image mockups for them.
- The design hook, `detect`, `live` and `generate` are web only. Do not rely on them for `apps/mobile`.
- Zero cost: no `impeccable login`, Pro, Loop or Journeys, and no image generation with a paid API key. These can also upload project files.
- Commit `PRODUCT.md`, `DESIGN.md` and the `.impeccable/` files that `init` says to commit (including surface briefs). Never commit `config.local.json` or captures.
- Small UI fixes need only a visual check.
- On mobile, verify on an emulator or phone: touch targets, TalkBack labels, large font size, 360 dp width, keyboard open. If you cannot run it, say so in the report.

## 8. Git

Ask before creating a branch or worktree, committing, pushing, merging or opening a PR. Show the pending changes first. Approval covers one operation. This applies even when a skill would branch or commit on its own, including creating a branch when on `main`.

## 9. Never relax

Input validation at trust boundaries, error handling that prevents data loss, security, accessibility, data integrity, required compatibility, the $0 budget, and anything the human explicitly asked for.

## 10. Project: Arsen 2.0

Android strength-training log for athletes. Offline first. The web admin panel is reserved for the owner as sole administrator.

### Stack

- `apps/mobile`: Expo (React Native), TypeScript, local SQLite.
- `apps/admin`: React web.
- `packages/core`: calculations and validation, no UI or platform code.
- Cloud: provider and plan are undecided. DB-0/DB-1/DB-5 select and validate an option within the $0 budget before implementation.
- Package manager: `pnpm`, exact versions.

Read the current documentation for the selected cloud provider before using its commands or APIs; do not rely on memory.

### Data rules

- Training data is written locally first. The cloud is reserved for accounts, backups, the global catalog, and the admin audit log.
- Weight is stored in kg; convert only for display.
- History joins by exercise ID, never by name.
- Past sessions never change when a routine or exercise is renamed or deleted.
- Drop sets add volume but do not count for weight-increase advice.
- Local rows use UUIDv7, `created_at`, `updated_at`, `deleted_at`. Schema changes ship with a tested migration.
- Every cloud table with user data has row-level security, tested with two accounts.

### Cost rules

- $0 total budget. No paid services, paid plans, paid dependencies, or usage overages.
- No secrets in the repo or in the app bundle.

### Languages and commands

**UI:** Spanish (es-MX). **Code and commit messages:** English. **Talk to the human in:** Spanish.

**Comandos raíz (PowerShell):**

- Instalar dependencias fijadas: `pnpm install --frozen-lockfile`
- Desarrollo móvil: `pnpm dev`
- Desarrollo admin: `pnpm dev:admin`
- Pruebas: `pnpm test`
- Typecheck: `pnpm typecheck`
- Lint: `pnpm lint`
- Build portable de core, admin y bundle Android: `pnpm build`
- Compilar/instalar development build Android local: `pnpm mobile:android`

Versiones fijadas: Node.js `24.24.0`, pnpm `12.31.0`. Requiere Node 24.24.0 y pnpm 12.31.0 instalados. No ejecutar `pnpm mobile:android` sin Android SDK y emulador/dispositivo preparados.
