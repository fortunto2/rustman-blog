---
type: concept
title: "Writing effective CLAUDE.md files"
description: "Patterns for writing agent instruction files. Karpathy's 4 principles (197k stars, #24 all-time), our hierarchical approach, what works, what doesn't. Quality Gate, progressive disclosure, refs over inline."
created: 2026-04-14
tags: [agents, context-engineering, methodology, claude-code]
course_module: 1
course_order: 3
publish: true
index_line: "How to write effective CLAUDE.md: Karpathy 4 principles (197k stars, #24 all-time on GitHub), hierarchical approach, Quality Gate, drift detection, what works and what doesn't"
cover: https://rustman.org/covers/writing-claude-md.webp
---

# Writing effective CLAUDE.md files

CLAUDE.md is the primary way to shape agent behavior. It loads into context on every request. The difference between a good and bad CLAUDE.md is the difference between an agent that helps and one that fights you.

## Karpathy's 4 principles (197k stars, #24 all-time)

[andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) went viral for good reason. Four rules addressing three real LLM failure modes:

**Failure modes:** silent assumptions, overcomplication, orthogonal changes.

**Rules:**
1. **Think before coding** -- state assumptions, ask when confused, push back on bad requests
2. **Simplicity first** -- minimum code, no speculative abstractions, no unrequested flexibility
3. **Surgical changes** -- touch only what's needed, match existing style, don't "improve" adjacent code
4. **Goal-driven execution** -- transform "add validation" into "write tests for invalid inputs, then make them pass"

These are good defaults. But they're generic. A project-specific CLAUDE.md needs more.

## Our approach: hierarchical CLAUDE.md

We use a 3-level hierarchy that Claude Code loads automatically:

```
~/.claude/CLAUDE.md              (129 lines) — who I am, stack, coding style
~/startups/CLAUDE.md             (63 lines)  — workspace navigation
~/startups/solopreneur/CLAUDE.md (408 lines) — KB commands, wiki, CRM, search
```

The project file is far over the ~100-line rule below (it has grown with the KB); the detail should move into linked files.

Each level adds context. Global is terse (language, stack, methodology). Workspace is routing ("each subdirectory has its own CLAUDE.md"). Project is detailed (every make command, search tools, conventions).

## What makes a good CLAUDE.md

**1. TOC, not encyclopedia.** ~100 lines of pointers. Link to detailed docs with `Ref:` paths. Don't inline 500 lines of rules.

```markdown
## Methodology
Ref: `~/startups/solopreneur/solo-factory/templates/principles/dev-principles.md`
- **Tests:** design first, code + tests at agreed seams; red-green only for tests a human owns
- **Schemas First:** Read Models/schemas/types/ before any work
```

**2. Quality Gate over long rule lists.** Three questions beat twenty rules:

```markdown
## Quality Gate (before completing ANY task)
1. "Am I building bullshit?" — Real problem or surface symptom?
2. "Is this code garbage?" — Would a master accept this?
3. "How to make this amazing?" — What 10x insight is everyone missing?
```

**3. Commands section.** Agent needs to know what it can run. Table format works:

```markdown
## Essential Commands
make idea T="Your idea"    # Capture idea
make wiki-search Q="query" # BM25 over the wiki
make wiki-lint             # Health check
```

**4. Don'ts section.** Explicit negative constraints prevent the most common mistakes:

```markdown
## Don't
- Modify .solo/, registry.yaml directly
- Create files without frontmatter
- Use global pip (use uv add)
```

**5. Drift detection.** Name the anti-patterns you've seen:

```markdown
## Drift
- Scheduling instead of doing → do now
- Bullets instead of code → commit
- One fix becomes refactor → stop
```

Codex reads CLAUDE.md too when `project_doc_fallback_filenames = ["CLAUDE.md"]` is set in `~/.codex/config.toml`, so one file serves both agents.

## What doesn't work

**Walls of text.** Agent skims like a human. 500 lines of rules = none of them followed consistently.

**Vague principles.** "Write clean code" means nothing. "Function >150 lines → split" is actionable.

**No hierarchy.** Everything in one file = bloat. Split: global preferences → workspace routing → project specifics.

**Copy-pasting Karpathy.** The 4 principles are good defaults but they're not your project. Add what's specific: your stack, your commands, your conventions.

## Generating CLAUDE.md for new projects

Our `/scaffold` skill generates CLAUDE.md from stack templates. The template includes:

- Stack-specific commands (make, pnpm, cargo)
- Dev principles reference
- Directory structure
- Essential commands
- Quality Gate
- Don'ts

See [[context-engineering]] for the broader pattern: CLAUDE.md as progressive disclosure.

See [[agent-mistake-fix-harness]] for the feedback loop: agent makes a mistake → fix the CLAUDE.md → mistake happens once.

## Links

- [Karpathy skills](https://github.com/multica-ai/andrej-karpathy-skills) -- 197k stars (#24 all-time), the baseline; repo moved from forrestchang/ to multica-ai/
- [[context-engineering]] -- CLAUDE.md as code, progressive disclosure
- [[agent-practices-now]] -- drift detection and complexity thresholds (block 10)
- [[agent-mistake-fix-harness]] -- the ratchet: mistake → harness fix
- [[claude-5-5-effort-and-cost]] -- the always-loaded rules measured and cut from 37.7 KB to 16 KB, effort dropped from xhigh to high
- [[claude-code-anatomy]] -- CLAUDE.md is the root node of the seven-component architecture; paper measures what sits behind it (98.4% infra)
- [[design-md-spec]] -- Google Labs' DESIGN.md applies the same CLAUDE.md pattern to visual identity: YAML tokens + markdown rationale, linted in CI
- [[github-top-100-agentic-shift]] -- a single CLAUDE.md file now outranks React by star velocity; 16 of GitHub's all-time top-100 are harness configs
