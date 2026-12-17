# AGENTS.md

<!-- oak-skills init wrote this starter. Replace each comment with this repository's details, keep the whole file to about 100 lines, and update it in the same pull request as the code it describes. -->

## What this repository is

<!-- One or two sentences: what it does, who uses it, and how it fits with Oak's other services. -->

## Commands

- Install: `nvm use`, `corepack enable` and `corepack install`, then `pnpm install`. First copy `.env.example` to `.env`; the README says where to find the values.
- Run locally: `pnpm dev`, on `http://localhost:3000`
- Build: `pnpm build`
- Test: `pnpm test:ci` runs the tests once, and `pnpm test:ci <path>` runs one file. `pnpm test` watches.
- Lint and type-check: `pnpm lint` and `pnpm check-types`
- Format: `pnpm format`, or `pnpm format:check` to check only
- CI runs `format:check`, `lint`, `check-types` and `test:ci` on every pull request.

## Architecture

<!-- A short map: the main folders, what lives in each, and how they depend on each other. -->

## Rules

- Name branches `<type>/<TICKET-ID>-<short-description>`, such as `feat/LESQ-123-lesson-search-filters` or `fix/ADOPT-123-focus-indicator`. The type is `feat`, `fix`, `chore` or `refactor`.

## Agent skills

This repository receives Oak's shared agent skills from the `@oaknational/oak-agent-skills` package. They're synced into `.agents/skills/`, and linked into `.claude/skills/` for Claude Code.

- Don't edit the synced skills here: `oak-skills check` fails on local edits, and the next sync would overwrite them.
- To improve a skill, edit it, then ask the user before running `pnpm exec oak-skills promote <skill>`. It opens a pull request in the central repository, which other people see, and restores the synced copy here.
- Which skills this repository receives is set by `oakSkills` in `package.json`.
