---
type: concept
description: "Every project should have a CLI utility that mirrors the core business logic without UI. Not a separate tool — the same modules, different entry point."
title: "CLI-first testing — every project gets a CLI mirror"
created: 2026-04-07
updated: 2026-12-24
tags: [testing, cli, integration, tdd, methodology]
course_module: 5
course_order: 3
publish: true
source_path: "1-methodology/dev-principles.md"
index_line: "Every project gets a CLI mirror; `make integration` is the rule, met by 16 of 40 Makefiles (2026-12-24). If it works from CLI, it's decoupled"
cover: https://rustman.org/covers/cli-first-testing.webp
---

Every project should have a **CLI utility** that mirrors the core business logic without UI. Not a separate tool — the same modules, different entry point.

```
lib/pipeline/       # Business logic (pure functions, no UI)
cli/main.ts         # CLI wrapper — calls same functions as UI
app/                # UI — calls same functions from lib/pipeline/
Makefile            # make integration — runs CLI with test data
```

Why this matters:
- **Integration testing** — verifies full pipeline end-to-end without browser/simulator
- **Debugging** — CLI is faster to launch, simpler to debug than UI
- **Pipeline-friendly** — CI/CD runs `make integration` without headless browser
- **Separation of concerns** — if logic works through CLI, it doesn't depend on UI framework

Rules:
- CLI uses same modules as UI (DRY — one implementation, two entry points)
- CLI must work without LLM / without network (deterministic fallback)
- `make integration` is the rule for every code project. Practice lags: on 2026-12-24, 16 of 40 Makefiles under my active projects had the target
- `/solo:scaffold` generates CLI stub, `/solo:build` uses `make integration` after pipeline tasks

Example: solograph serves MCP and answers every read as a `--json` command from the same code.

This is a forcing function for clean architecture: if your business logic can't run from a CLI, it's too coupled to the framework.

- [[dev-principles-summary]] — origin: CLI-first testing section
- [[one-pain-one-feature-launch]] — CLI enables rapid validation: ship logic, test via CLI, add UI later
- [[solo-methodology]]: where the rule sits in the solo dev workflow
- [[native-frontend-toolchain]] — "compilation as integration test": a type checker over generated API types is the cheapest CLI-first gate
