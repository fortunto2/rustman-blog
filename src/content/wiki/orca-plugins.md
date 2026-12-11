---
type: guide
title: "Writing an Orca plugin: a director panel over many agent tabs"
description: "How Orca plugins work (content, sandboxed frames, trusted workers), the dev loop from scaffold to screenshot, what I learned building a Director panel over my agent tabs, and the directions the API leaves open."
created: 2026-12-11
updated: 2026-12-11
tags: [orca, plugins, agents, harness, tools, ui]
publish: true
index_line: "Orca plugins (Dec 2026, Orca 1.4.301): kinds (content-only theme/syntax/language pack; sandboxed editor/panel frames; trusted-worker = own Node process), components panel in TSX with Orca widgets (Table, KeyValue, Tabs, List...), worker-panel pattern (one protocol.ts, plugin.request / panels.post), host methods (workspace, terminal, agent.resume, agent.listSessions, automation.*), hooks (agent.prompt.before, agent.tool.before, terminal.send guard), dev loop (create, test, check, dev load --approve, shot). Lessons: workspace.changed fires on every tab rename (filter by workspaceId, single-flight), orca CLI calls cost 1-3 s (keep numbers in your own CLI, run calls in parallel), undefined field = non-JSON reply, Table beats hand-built rows. Example: Director panel (Here / Decide / Machine)"
learned_from: "Building harness/orca-director, session 2026-12-11"
cover: https://rustman.org/covers/orca-plugins.webp
---

# Writing an Orca plugin

![The Director panel: three tabs, each answering one question](/images/posts/orca-plugins/director-panel.jpg)

*A mockup with example data. The real panel is drawn by Orca's own widgets in the right sidebar.*

## Why I wrote one

I run many coding agents at once in [Orca](https://github.com/stablyai/orca), each in its own
worktree tab, plus automations that open a new tab on every run. After a day I had two dozen tabs and
kept asking the same three questions: *what is this tab for, what is waiting on me, is the machine
working?* Orca shows the parts (the tab list, the Automations page, the session history) but has no
view from above. So I wrote one as a plugin: the **Director** panel. It took one evening and
no server, because a plugin can run its own process next to Orca.

The plugin is open source: [solo-factory/orca-plugins/director](https://github.com/fortunto2/solo-factory/tree/main/orca-plugins/director). Its README states the small CLI contract it reads, so any backend that prints those JSON shapes can drive it.

The rule I kept: **the panel computes nothing.** Every number comes from my own CLI (`director --json`),
which agents and cron jobs use too. The plugin only lays it out and wires the buttons. One fact,
one place; see [[harness-registry]] for where those numbers come from.

## What a plugin can be

`orca plugin create <dir> --template <kind>` scaffolds each kind:

| Kind | Runs code? | Approval |
|------|-----------|----------|
| `theme`, `terminal-theme`, `icon-theme`, `syntax`, `language-pack` | no, content only | none |
| `panel`, `editor` | yes, in a sandboxed frame (HTML) | `--approve` |
| `components` | a panel in TSX from Orca's widgets, no build step | `--approve` |
| `worker-panel` | a components panel plus its own Node.js worker | `--approve` |
| `hook` | a worker only, a guard on an action (e.g. refuse a dangerous `terminal.send`) | `--approve` |

The worker (`execution: "trusted-worker"`) is the powerful part: a separate Node process with your
user's access to the machine. It can run your scripts with `execFile`, read files and call the Orca
host. The manifest lists **capabilities**, and Orca shows them in plain words before you approve:
`workspace:read`, `workspace:write`, `terminal:send`, `agent:read`, `agent:launch`, `history:read`,
`storage:own`, `settings:own`. A changed grant changes the fingerprint, so the next load asks again.

## The shape of a worker panel

```
orca-plugin.json     id, panels, commands, settings, capabilities
src/protocol.ts      request and event types shared by panel and worker
src/worker.ts        orca.panels.handle('board.refresh', ...)  -> runs your CLI
src/state.ts         atoms (persist: 'plugin' | 'storage') and actions
src/panel.tsx        Tabs, Table, KeyValue, Button ... from 'orca'
src/panel.check.ts   scenarios `orca plugin check` renders
src/panel.test.tsx   tests `orca plugin test` runs
```

The panel calls `plugin.request('here.get', {scope})`; the worker answers. The worker pushes with
`orca.panels.post('board.changed', snap)`. A single `protocol.ts` types both sides, so a renamed
field fails `tsc`, not the user.

**The host API** (what the worker can ask Orca for): `workspace.list | readContext | open | create |
rename`, `terminal.list | create | focus | send | read | close`, `agents.list`, `agent.launch |
resume | listSessions`, `automation.list | create | update | delete`, `project.list | setHidden`,
`notifications.show`, `storage.*`, `secrets.*`, `settings.*`, `commands.run`, `shell.openExternal`,
`files.saveAs`, `editor.open`. **Events and hooks:** `workspace.changed | created | removed`,
`agent.status.changed`, and the *before* hooks `agent.prompt.before`, `agent.tool.before`,
`agent.launch.before`, `workspace.create.before`, `editor.save.before`, which can change or refuse
an action.

**The widgets** (components panel): Stack, Row, Grid, Box, Card, Tabs, Table, Tree, List, KeyValue,
Text, Heading, Markdown, CodeView, Image, Button, IconButton, Select, Input, Switch, Slider, Callout,
Progress, Spinner, RelativeTime, Badge, Collapsible, Toolbar. No CSS: that is the point. The panel
looks native in every Orca theme because it can only be made of Orca's own parts.

## The dev loop

```sh
orca plugin create ./director --template worker-panel
orca plugin test ./director          # your tests, against a fixture
orca plugin check ./director         # renders each scenario, reports layout issues
orca plugin dev load ./director      # prints the grants and a fingerprint
orca plugin dev load ./director --approve <fingerprint>
orca plugin dev request local.director here.get --data '{"scope":"All"}'   # call a handler
orca plugin logs local.director      # console.log from the worker
orca plugin shot local.director --panel director --out panel.png          # look at it
```

`dev load` from a folder means a `git pull` updates the plugin live. The agent that writes the plugin
can screenshot its own work with `shot` and judge it, the way a human would glance at the sidebar.

## What I got wrong (so you do not)

- **`workspace.changed` is noisy.** It fires when the focused workspace changes *and* whenever its
  terminals are opened, closed or renamed, and agents retitle their tabs constantly. I reloaded on
  every event; each started a Python process, and Orca crawled. Fix: reload only when
  `context.workspaceId` changes, and allow one request in flight (later calls collapse into one rerun).
- **The `orca` CLI costs 1 to 3 s per call** (`terminal list`, `automations runs`, `worktree show`).
  A board built from four calls in a row took 9.5 s. Run them side by side, cache the board, and
  show the cached one at once. Keep the fast view (where am I) off the slow path: it now answers in
  0.2 s because it reads one local JSON file instead of asking Orca.
- **`{ error: undefined }` is not JSON.** A worker reply with an undefined field came back as
  "answered with a non-JSON value". Spread the field in only when it has a value.
- **Use the table.** My hand-built rows (`Row` + ghost `Button` + `Text`) let the button take the
  whole width and squeezed the label after it into a one-letter column. `Table` aligns columns and
  truncates by itself. Build a row by hand only when it needs buttons, and put the short label first.
- **Click should go to the existing tab.** `agent.resume` always opens a new one. Look the session
  up in `agents.list` first and `terminal.focus` its tab; resume only a closed session.
- **`shot --act` and `--scenario` need Orca's window minimized**, so the agent never clicks under
  your hands. A plain `shot` of the live panel works any time.

## Directions: it is barely limited

A worker is a full process with your access, and the host lets it read and drive workspaces,
terminals, agents and automations. So the panel is a front end to anything you can script:

- **A director over agents** (mine): which tab belongs to which task, what waits on you, which
  automation failed; collect the final reports of finished run tabs into one note and close them.
- **Guards**: a `hook` on `terminal.send` that refuses `rm -rf /` or a force-push; an
  `agent.tool.before` hook that blocks writes outside the repo; `agent.prompt.before` that adds
  the project's rules to every prompt.
- **Launchers**: spin up a worktree plus an agent with a brief from a template, one button per kind
  of task; schedule it as an automation from the same panel.
- **Your own data next to the code**: product metrics, error rates, store reviews, CI status, an
  inbox of requests: anything your CLI can print as JSON.
- **Editors**: a custom editor for a file type (a `.dc.html` design board, a `.jsonl` ledger, a
  MIDI file) in a sandboxed frame.
- **Looks and languages**: themes, terminal themes, icon themes, syntax and language packs need no
  code and no approval at all.

The limit is the sidebar's width, not the API. Keep each tab to one question, and keep the logic in a
CLI the rest of your tools can call too. More on the loops this panel watches: [[every-task-is-a-loop]],
[[agent-harness]].
