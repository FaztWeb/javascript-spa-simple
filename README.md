# Vanilla JavaScript SPA

A simple single-page application (SPA) built with vanilla JavaScript, HTML, Sass, and Bootstrap. It uses hash-based navigation and renders pages without a full browser reload.

## Features

- Navigates between Home, Posts, and not-found views using URL hashes such as `#/` and `#/posts`.
- Displays the Home page with a button that opens a browser alert.
- Fetches and displays posts from the JSONPlaceholder API.
- Shows the total number of posts returned.
- Uses Webpack to develop and build the application.

## Requirements

- Node.js 22.15.0 or later
- npm

## Installation

Install the locked project dependencies:

```shell
npm ci
```

Use `npm install` instead when intentionally changing dependencies or the lock file.

## Running the application

Start the development server:

```shell
npm start
```

Webpack opens the application in a browser and watches source files for changes.

Available routes:

- `#/` or an empty hash — Home page
- `#/posts` — Posts page
- Any unknown hash — Not-found page

## Available scripts

| Script | Command | Description |
| --- | --- | --- |
| Build | `npm run build` | Removes `dist/`, then creates a production bundle in `dist/`. |
| Start | `npm start` | Starts the Webpack development server and opens the application. |
| Clean | `npm run clean` | Deletes the generated `dist/` directory. |
| Lint | `npm run lint` | Runs ESLint against files in `src/`. |
| Test | `npm test` | Runs the Node.js test files in `test/`. |
| Audit | `npm run audit` | Checks dependencies for vulnerabilities and fails at critical severity or higher. |
| Audit fix | `npm run audit:fix` | Attempts to apply compatible npm dependency security fixes. |
| Check updates | `npm run check:updates` | Lists dependencies that have newer versions available. |
| Upgrade packages | `npm run upgrade:packages` | Updates dependency ranges with `npm-check-updates`, then runs `npm install`. |

## Production build

Create the production output:

```shell
npm run build
```

The deployable files are written to `dist/`.

## Testing and validation

Run the complete local checks:

```shell
npm test
npm run lint
npm run audit
npm run build
```

## CI workflow

The GitHub Actions workflow runs on pushes and pull requests unless the only
changed file is `README.md`. It can also be started manually with
`workflow_dispatch`. Audit, lint, test, and dependency-update checks run in
parallel. The production build starts only after all four checks succeed.

```mermaid
flowchart TD
    trigger["Push or pull request<br/>(except README-only changes)"]
    manual["Manual workflow_dispatch"]
    trigger --> audit["Audit dependencies"]
    trigger --> lint["Lint source code"]
    trigger --> test["Run automated tests"]
    trigger --> updates["Check dependency updates"]
    manual --> audit
    manual --> lint
    manual --> test
    manual --> updates
    audit --> build{"All checks succeeded?"}
    lint --> build
    test --> build
    updates --> build
    build -->|Yes| production["Build application"]
    build -->|No| skip["Build is skipped"]
```

Failed audit, lint, test, or build jobs print diagnostic information and
attempt to upload npm debug logs as workflow artifacts.
