# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

The commands, code style and logging rules are in AGENTS.md (imported above). What follows covers things AGENTS.md doesn't.

## Commands (run in `@gvdp/mutator-bot/`)

- `pnpm test`: AVA compiles with `tsc` first and runs the **compiled** tests from `dist-test/src/` (see `ava.config.mjs` `rewritePaths`). This means a type error breaks the test run.
- `pnpm build`: compiles with `tsconfig.build.json` into `dist/`. Required before the `sample-app` or the `mutator-bot` bin can use your changes, because they run `dist/index.js`.
- Keep test output (`tsconfig.json` → `dist-test/`) and build output (`tsconfig.build.json` → `dist/`) in separate folders. When the bot mutates its own source, every test run compiles the mutated code. If tests compiled into `dist/`, that mutated code would replace the bot's own runtime (see #524).
- Run the CLI locally from source with `tsx`: `pnpm find-mutations`, `pnpm run-mutations`, `pnpm start` (the `all` command in watch mode). These scripts use `MUTATION_FILE=test-mutations.json` so the committed `mutations.json` stays untouched.
- End-to-end regression check: run `pnpm build` in the package, then `pnpm run-test` in `sample-app/`. This runs find + run mutations on `sample-app/source.*` and json-diffs the output against `expected-mutations.json`. When an output change is intended, update the baseline with `pnpm update-results`. CI runs this check as `mutate-sample-app` in `.github/workflows/test.yml`.

## What it does

The tool is a mutation-testing bot that runs as a yargs CLI (`index.ts`). The CI pipeline (`.github/workflows/dogfood.yml`, which runs the bot on its own `src`) calls the subcommands in this order:

1. `find-mutations`: parses each file matched by `FILE_GLOB` with **tree-sitter** (JS/TS grammars). It records candidate mutations and merges them into the existing state, dropping mutations that no longer exist in the source.
2. `retest-mutations`: re-runs the mutations that already have issues, then closes issues whose mutation is now killed.
3. `run-mutations`: tests at most `config.mutationsToTestInOneRun` untested mutations. Mutations ticked in the dashboard issue are always run first.
4. `update-issues`: closes, updates and creates GitHub issues for surviving mutations. Creation is rate-limited by `maxConcurrentOpenIssues` and `maxIssuesPerWeek`; a mutation ticked in the dashboard bypasses the weekly limit.
5. `update-dashboard`: writes a single "dashboard" issue that holds markdown checklists. Each item embeds `<!-- mutation-id: … -->`, which is how ticked checkboxes are read back.

CI restores `mutations.json` and `unmatchedNodes.json` from the unprotected `mutation-state` branch before step 1. After step 5 it commits the updated files back to that branch, not to `main`, as `chore: update mutation state [skip ci]`. The copies on `main` are only the starting point while that branch does not exist.

## Architecture

- **State is a JSON file** (`MUTATION_FILE`, default `mutations.json`) shaped as `MutationState`, which holds `mutations` keyed by id plus `config`. `src/state/state.ts` loads and saves it. Every command reads the file, transforms it and writes it back. Functions take a mutations map and return a new or updated one.
- **Mutation id** is the md5 of `startIndex-fileName-type-text` (`src/mutating/mutate.ts`). Changing any part of that formula invalidates every stored id and its issue link.
- **Mutation types** live in the `mutationTypes` table in `mutate.ts`. Each type maps a tree-sitter `nodeType` to either a string `replacement` or a `replaceFn`. To add a new mutation operator, add an entry to that table.
- **Running a mutation** overwrites the source file on disk, runs `TEST_COMMAND` (default `pnpm test`) through execa (50s timeout), then restores the file. If the tests pass, the mutation "survived". Before any run, `verifyTestSucceedsWithoutMutation` checks that the suite passes unmutated.
- **Issue clients** are chosen by `getClient(env)` in `src/client/client.ts`. With `CREATE_ISSUES=true` it returns `GithubIssueClient`, which shells out to the `gh` CLI (needs `GH_TOKEN`). Otherwise it returns `DummyIssueClient`, which does nothing. Both implement `BaseClient`.
- **Global types**: `Mutation`, `MutationState`, `BaseClient`, `Issue`, etc. are ambient declarations in `src/global.d.ts` and are not imported. That file also declares a `'*.js'` module shim.
- **Config**: env vars are validated with envalid in `environment.ts` (`CREATE_ISSUES`, `SAVE_UNMATCHED`, `FILE_GLOB`, `MUTATION_FILE`). Rate limits are in `config.ts`. `TEST_COMMAND` and `TEST_DATE` are read directly from `process.env`; set `TEST_DATE` to get deterministic dates in tests and in the sample-app output.
- `codeLocationLink` hardcodes the package path `@gvdp/mutator-bot` (see the todo in `identifyMutations`).

## Release

Releases use [release-plan](https://github.com/release-plan/release-plan); see `RELEASE.md`. On every push to `main`, `plan-release.yml` opens or updates a "Prepare Release" PR with the version bump and CHANGELOG entry. Merging it (run `./deploy.sh` from a clean `main`, which finds the PR and squash-merges it after confirmation) makes `publish.yml` publish to GitHub Packages (`npm.pkg.github.com`), push the tag and create a GitHub Release. The version bump comes from PR labels (`breaking`, `enhancement`, `bug`, `documentation`, `internal`), not from commit messages, so every PR needs one of those labels. Commits still follow conventional-commit style.
