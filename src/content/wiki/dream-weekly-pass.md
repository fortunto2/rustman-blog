---
type: concept
title: "Dream: a weekly pass that checks what the agents believe against what is true"
description: "A scheduled pass over agent memory and instruction files: a bounded slice per run, each claim checked against its source, a second agent attacks each fix, finding and applying split between two roles, and one number (owner corrections per 100 messages) that says whether the harness got better."
created: 2026-12-18
updated: 2026-12-24
tags: [harness, memory, agents, dream, loss, harness-core]
publish: true
course_module: 3
course_order: 9
learned_from: "harness-core docs/dream-spec.md, merged 2026-12-18 from two working implementations (one on the laptop that applied its fixes, one on a box that only proposed)"
index_line: "Dream spec: read a bounded slice (60 sessions, 20-40 notes), check each claim against its source, attack each fix with a second agent, find anywhere / apply only on the owner's machine after a backup. Coverage: the session cursor moves only when analyzed == window. Loss = owner corrections per 100 owner messages; a fix that does not move it in a week is reverted. Spec: harness-core docs/dream-spec.md"
cover: https://rustman.org/covers/dream-weekly-pass.webp
---

# Dream: the weekly pass over memory

Agents keep notes: memory files, instruction files, rules. Notes rot. A path moves, a decision is
reversed, two notes start to disagree. Nobody rereads them, so the agent keeps acting on last month's
truth. **Dream** is the weekly job that rereads them, like sleep sorting the day. (Since 22 December
2026 my copy reads the day's new sessions every night; checking the notes, scoring and fixing stay
weekly, on Sunday.)

The spec lives in one place, harness-core `docs/dream-spec.md`; each profile's dream job is a pointer to
it plus its own paths. Here is the idea in five lines:

1. **Read a slice, not everything.** At most 60 new sessions and 20-40 notes a run, oldest-checked first.
2. **Check each claim against its source.** A note that names a file, command or decision is checked
   against that file, command or record. A note whose source is gone is a finding.
3. **Attack each fix.** A second agent tries to break every proposed edit before it counts. What does
   not survive stays in the report as withdrawn, so the next run does not propose it again.
4. **Look across.** Duplicates, contradictions, notes that an always-loaded file already says. A
   contradiction keeps both sides, marked, never silently overwritten.
5. **Apply carefully.** Finding can run anywhere tokens are spare (a box, a night window, read-only).
   Applying happens only on the owner's machine, after a backup, followed by a memory check.

## How it knows it read everything

The trap of a bounded pass is a run that dies halfway and still says "done". So the session cursor
moves only when the number of sessions analyzed equals the number in the window; a short run leaves it
where it was, and the next run retries. Notes work the same way: stamped only when their check returned
a verdict.

## The one number

**Owner corrections per 100 owner messages** in interactive sessions. Each run counts them, picks the
top theme, makes one fix at the lowest layer that holds it (a hook or check before a skill line, before
an instruction line, before a memory note), and logs it. A week later the number judges the fix: if it
did not move beyond two standard errors, the fix is reverted. That turns "improving the harness" from a
feeling into a loop with a ledger.

## Connections

- [[self-improving-harness]]: the wider idea
- [[agent-mistake-fix-harness]]: fix the harness, not the answer
- [[every-task-is-a-loop]]: why the fix is kept or reverted by a number
