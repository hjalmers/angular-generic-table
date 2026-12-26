# CLAUDE.md

## Project overview

Angular library (`@angular-generic-table/core`) providing a configurable table component with sorting, pagination, search/highlighting, row selection, keyboard navigation, and footer calculations.

Two workspace projects:
- **`core`** (`projects/core/`) — the library, built with `@angular/build:library`
- **`docs`** (`projects/docs/`) — standalone Angular app with example components (replaces Storybook)

Plus a standalone (non-Angular) Node package:
- **`mcp`** (`tools/mcp-server/`) — `@angular-generic-table/mcp`, a Model Context Protocol stdio server that exposes the `TableConfig` schema, an API reference, and config generate/validate tools so AI assistants can wire up the table correctly. Self-contained (own `package.json`/lockfile, built with `tsc`); not part of the Angular workspace.

## Tech stack

- Angular 22, RxJS 7, TypeScript 6.0, Bootstrap 5
- Signals throughout (input, output, computed, linkedSignal, effect)
- OnPush change detection everywhere (including root AppComponent)
- Control flow syntax (@if, @for, @switch, @let)
- Standalone components (no NgModules except backward-compat wrappers)

## Commands

```bash
nvm use 22                                    # requires Node >=22.23.5 (commitizen 6)
npm run build                                 # build core library (@angular/build:library)
npm run build:docs                            # build docs app
npm test                                      # run vitest (core library)
ng serve docs                                 # serve docs app locally
npm run commit                                # commitizen interactive commit
npx agent-browser install                     # one-time: fetch Chromium for the agent-browser skill
npm run build:mcp                             # install + build the MCP server (tools/mcp-server)
npm run test:mcp                              # run the MCP server's vitest suite
```

## Project structure

```
projects/core/src/lib/
  core.component.ts          # main table component
  core.component.html        # table template
  core.module.ts             # backward-compat NgModule wrapper
  pagination/                # pagination component + module
  gt-delta/                  # delta percentage component
  pipes/                     # 6 standalone pipes (highlight, dynamic, sort-class, etc.)
  models/                    # interfaces (TableConfig, TableColumn, TableRow, etc.)
  utilities/                 # pure functions (chunk, search, sort, calculate)
  scss/                      # library styles
  
projects/docs/src/app/
  app.routes.ts              # lazy-loaded example routes
  examples/                  # 13 example components
  components/tabs/           # code snippet display with highlight.js

tools/mcp-server/
  src/index.ts               # MCP server bootstrap (resources + tools)
  src/schema.ts              # Zod schema — single source of truth, mirrors models/*.interface.ts
  src/api-reference.ts       # curated markdown API reference
  src/tools/                 # generate-config + validate-config (pure functions)
```

## Conventions

- **Commits**: Angular conventional commits via commitizen + commitlint. Types: `feat`, `fix`, `refactor`, `perf`, `test`, `chore`, `ci`, `docs`. Scope examples: `core`, `docs`, `deps`.
- **Releases**: semantic-release from `main` branch, publishes to npm from `dist/core`. Docs deploy to gh-pages on push to `main` (old root docs archived under `/legacy/`).
- **Formatting**: prettier + pretty-quick on staged files
- **Change detection**: always use `signal()` for properties that change asynchronously in OnPush components — plain properties won't trigger re-renders under the OnPush root

## Testing

- **Runner**: Vitest 5 with `@analogjs/vite-plugin-angular`
- **Config**: `projects/core/vite.config.mts`
- **Setup**: `projects/core/src/test-setup.ts` exports `initTestBed()` — call it at the top of any spec file that uses `TestBed`
- **Pattern**: pure function tests need no setup; component tests import `initTestBed` from `../../test-setup`
- **Run**: `npm test` or `cd projects/core && npx vitest run`
- **e2e**: `npm run e2e` (Playwright, serves the docs app). Import `test` from `e2e/fixtures.ts`, which mocks the external API used by the examples

## Key architecture notes

- The core component uses a signal derivation graph: `data` input -> `expandedData` -> `searchedData` -> `processedData` -> `table` (chunked for pagination)
- `processedData` is split into separate search and sort computed signals for performance
- `DynamicPipe` caches pipe instances per type; `HighlightPipe` caches compiled regex per search term
- Observable backward-compat getters (`table$`, `data$`, etc.) are lazy-cached with `??=`
- `pageChange` is emitted synchronously from the `paginationIndex` setter (not from an effect)
- `orderedColumns` / `orderedRows` computed signals replace the impure `keyvalue` pipe in templates