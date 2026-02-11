# Agent Guide for Mutator Bot

This repository is a monorepo managed with `pnpm`. The primary application logic resides in `@gvdp/mutator-bot`.
This guide provides instructions for AI agents (and humans) on how to work effectively within this codebase.

## 1. Build, Lint, and Test Commands

You can run these commands from the root or within the `@gvdp/mutator-bot` directory.

### Installation
*   **Install dependencies:** `pnpm install`

### Testing
This project uses **AVA** for testing.
*   **Run all tests:** `pnpm test`
*   **Run a single test file:** `npx ava path/to/file.test.ts`
    *   *Example:* `npx ava src/state/state.test.ts`
*   **Run tests matching a specific title:** `npx ava -m "keyword"`
    *   *Example:* `npx ava -m "returns empty mutation state"`
*   **Watch mode:** `pnpm test:watch` (or `npx ava --watch`)

### Linting & Formatting
The project uses ESLint, Prettier, and TypeScript for code quality.
*   **Run Linting (ESLint + Types + Prettier Check):** `pnpm lint`
*   **Fix Formatting (Prettier):** `pnpm lint:format:fix`
*   **Run Type Check Only:** `pnpm lint:tsc`

### Building
*   **Build project:** `pnpm build`
    *   This removes the `dist/` directory and compiles TypeScript to JavaScript.

## 2. Code Style & Conventions

### TypeScript & Modules
*   **Strict Mode:** TypeScript `strict: true` is enabled. Ensure strict typing.
*   **Native ESM:** The project is configured as `"type": "module"`.
    *   **CRITICAL:** You **must** include the `.js` extension when importing local files.
    *   *Correct:* `import { foo } from './utils.js';`
    *   *Incorrect:* `import { foo } from './utils';`
*   **Target:** Node 16+ (ESNext).

### Coding Standards
*   **Async/Await:** Use `async/await` for asynchronous operations.
    *   **Floating Promises:** Do not leave promises floating. Always `await` them or handle catch blocks. ESLint will warn about this.
*   **Naming:**
    *   Variables/Functions: `camelCase`
    *   Classes/Interfaces: `PascalCase`
    *   Files: `kebab-case.ts` (e.g., `update-issues.ts`)
*   **Logging:**
    *   **Do not use** `console.log` or `console.error`.
    *   Use the project's logger factory:
        ```typescript
        import { logger } from './src/util/logger.js'; // Note .js extension
        const log = logger('module-name');
        
        log.info('message');
        log.error(error, 'message');
        ```
*   **Unused Variables:** Allowed only if prefixed with `_`.

### Testing Conventions (AVA)
*   Import `test` from `ava`.
*   Use the `t` execution object for assertions (`t.is`, `t.deepEqual`, `t.true`, etc.).
*   Tests should be co-located with the source file or in a structure mirroring `src` if separate.
*   **Example:**
    ```typescript
    import test from 'ava';
    import { myFunction } from './my-module.js';

    test('myFunction returns true', t => {
      const result = myFunction();
      t.true(result);
    });
    ```

### CLI Structure
*   The application is a CLI tool built with `yargs`.
*   Commands are defined in `index.ts` or `src/commands/`.
*   Use `yargs` patterns for argument parsing.

## 3. Workflow for Agents

1.  **Exploration:**
    *   Use `ls` and `read` to understand the file structure before making changes.
    *   The main code is in `@gvdp/mutator-bot/src`.
    *   Configuration files are in `@gvdp/mutator-bot/` (tsconfig, eslint, etc.).

2.  **Implementation:**
    *   **Verify First:** Run `pnpm test` or a specific test to establish a baseline.
    *   **Edit:** Make changes ensuring strict typing and correct import extensions (`.js`).
    *   **Test:** Run the specific test for the file you modified (`npx ava ...`).
    *   **Lint:** Run `pnpm lint` to check for formatting or linting errors.

3.  **Troubleshooting:**
    *   If you see `ERR_MODULE_NOT_FOUND`, you likely missed a `.js` extension in an import.
    *   If you see `FloatingPromise`, you forgot to `await` an async function.
