---
type: project
description: "SSH client for iPhone with a real PTY and tmux by default, so losing signal does not kill the session. Keys are generated on the device, kept in the Keychain and synced only through your own iCloud Keychain."
title: "SuperDuper Terminal — SSH from a phone that survives the signal"
created: 2026-08-14
tags: [project, ios, swift, ssh, tmux, devtools, terminal]
project_type: app
app_store_id: "6758515520"
publish: true
source_url: "https://apps.apple.com/app/apple-store/id6758515520"
index_line: "SuperDuper Terminal: iPhone SSH client with a real PTY and tmux by default. Keys generated on device, synced through the user's own iCloud Keychain, Face ID an optional setting (off by default)"
cover: https://rustman.org/covers/project-swift-terminal.webp
---

# SuperDuper Terminal

Nobody develops from a phone. What people actually do is check on a long-running job,
restart a service, or answer a prompt from an agent that is still waiting.

[SuperDuper Terminal](https://apps.apple.com/app/apple-store/id6758515520) is built for
that shape of use. A full SSH terminal with a real PTY — colours, cursor keys, everything a
shell expects — and **tmux sessions by default**, which is the decision the rest follows
from. Close the app, walk into a tunnel, lose the signal: reconnect and you are exactly
where you left off. On a phone the connection is not an edge case, it is the normal
condition.

Multiple servers and live sessions from a tab strip. A keyboard row with the keys iOS hides
from a command line: Esc, Ctrl, Tab, arrows, pipe, slash. Port forwarding when a remote port
needs to be local.

## Your keys never reach us

Ed25519 and ECDSA keys are generated on the device and stored in the Keychain. The app also
offers RSA, but RSA keys cannot log in yet, so pick one of the other two. If iCloud
Keychain is on, Apple syncs them, end-to-end encrypted, to your other devices on the same Apple
ID. We never receive them, so we have no server that could be asked for them. Face ID for keys
is a setting, off by default, and it does not cover the synced copy.

Version 1.0, the one in the App Store, sends no usage events. From 1.0.1, not released yet, the app
sends anonymous ones (a launch, a connection that worked or failed) to our own analytics, never a
key, a host name or a command.

Free.
