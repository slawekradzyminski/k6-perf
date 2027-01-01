<div align="center">

  ![banner](docs/ts-js-k6.png)

# k6 performance tests in TypeScript

[![k6](https://github.com/slawekradzyminski/k6-perf/actions/workflows/push.yml/badge.svg?branch=main)](https://github.com/slawekradzyminski/k6-perf/actions/workflows/push.yml)

</div>

Example [k6](https://grafana.com/docs/k6/latest/) tests written in TypeScript. k6 runs `.ts` files directly (by default since v0.57), so there is no bundler and no build step.

This repository started as a copy of Grafana's `k6-template-typescript`, which is now archived because native TypeScript support replaced it.

## Running a test

[Install k6](https://grafana.com/docs/k6/latest/set-up/install-k6/), then:

```bash
k6 run src/get-200-status-test.ts
```

For a quick, low-load check, override the options from the command line:

```bash
k6 run --vus 1 --iterations 2 src/get-200-status-test.ts
```

All scripts read the target from `BASE_URL`, so you can point them at your own environment:

```bash
k6 run -e BASE_URL=https://test.example.com src/get-200-status-test.ts
```

Each script has a threshold on its checks, so k6 exits with an error when more than 5% of them fail.

## Running with Docker

Without installing k6, mount the repository into the official image:

```bash
docker run --rm -v "$PWD":/app -w /app grafana/k6 run src/get-200-status-test.ts
```

Or build the image from this repository, which contains the scripts and assets, and run it with Docker Compose:

```bash
docker compose up --build
```

To run another script:

```bash
docker compose run --build --rm k6 run src/post-file-test.ts
```

## Type checking

k6 only strips the types, it does not check them. Node.js 24 is needed for the type check and for editor completion, not for running the tests:

```bash
npm ci
npm run typecheck
```

## Scripts

| Script | What it does |
| --- | --- |
| [`get-200-status-test.ts`](src/get-200-status-test.ts) | GET a page and expect status 200 |
| [`post-400-status-test.ts`](src/post-400-status-test.ts) | POST and expect status 400, with a random pause from the remote `k6-utils` library |
| [`post-file-test.ts`](src/post-file-test.ts) | Upload a file from `assets` |

By default, all of them call [QuickPizza](https://quickpizza.grafana.com), Grafana's demo application for k6.

## Writing your own tests

- Generate a starting point with k6's own scaffolding, the current alternative to the old template repository:

  ```bash
  k6 new src/my-first-test.ts
  ```

  Add `--template protocol` or `--template browser` for a fuller example. Those two are written as plain JavaScript and need a few type fixes to pass the strict type check.

- Put tests in `src` and end the file name with `-test.ts`; CI validates every file that matches.
- Put static files in `assets` and open them with a path relative to the script, for example `open('../assets/test.png', 'b')`.
- Import local modules with their full file name, for example `import { helper } from './helper.ts'`. k6 does not use Node.js module resolution.
- Use `import type` for types.
- k6 cannot import npm packages directly. Only if you need one do you need a [bundler](https://grafana.com/docs/k6/latest/using-k6/modules/#use-nodejs-modules).

## Learn more

- [TypeScript support in k6](https://grafana.com/docs/k6/latest/using-k6/javascript-typescript-compatibility-mode/)
- [Modules](https://grafana.com/docs/k6/latest/using-k6/modules/)
- [Organizing a k6 test suite](https://grafana.com/blog/2024/04/30/organizing-your-grafana-k6-performance-testing-suite-best-practices-to-get-started/)
