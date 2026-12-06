---
type: hub
title: "Tools and Infrastructure"
description: "The libraries, CLIs, compute and model providers I use or evaluated for building alone: Rust tooling, storage, cheap compute, LLM credits, and the terminal."
created: 2026-11-01
tags: [hub, tools, infrastructure, rust, cli, llm]
publish: true
index_line: "Hub: tools + infra. Rust (actix, awesome-rust, dano media checksums, deepwiki-rs C4 docs, RustFS 2.3x MinIO on small objects, JS toolchain rewritten in Rust/Go 10-100x), compute & models (measured burst CPU/GPU prices, LLM free tiers and credits, Codex OAuth proxy, RLHF book), terminal (tv fuzzy finder). Two-tool infra rule: infra-two-tools"
cover: https://rustman.org/covers/tools-and-infrastructure.webp
---

# Tools and Infrastructure

What sits under the products: libraries I build on, tools I run every day, and where compute and
model calls come from when the budget is one person's. How little infrastructure I actually run is
in [[infra-two-tools]]; my own open-source tools are on [/projects/](/projects/).

## Rust

- [[awesome-rust]]: the community catalog of Rust libraries
- [[actix-actor-framework]]: typed actors with supervision, the base of actix-web
- [[dano-media-checksums]]: checksums of the media streams, stable across renames and container swaps
- [[auto-montage-principles]]: the five jobs of any auto-montage engine, six principles from building one, and how an agent calls Life2Film's engine through Studio's MCP door
- [[deepwiki-rs]]: C4 architecture docs generated from a codebase
- [[rustfs-object-storage]]: S3-compatible storage, 2.3x faster than MinIO on small objects
- [[native-frontend-toolchain]]: the JS toolchain rewritten in Rust and Go, 10 to 100 times faster

## Compute and models

- [[cloud-models-now]], [[local-models-now]], [[agent-stack-now]]: what I use now, one pick per job (living pages, rewritten in place)
- [[cheap-compute-cpu-gpu]]: measured prices for burst CPU, a small CUDA job and single-GPU training
- [[llm-providers-credits]]: free tiers, startup credits and open models
- [[cartesia]]: speech synthesis, transcription and voice agents; the 12-month startup grant and where it goes
- [[codex-oauth-proxy]]: LLM calls through a ChatGPT subscription, no API key
- [[e-means-kmeans-replacement]]: Meta's k-means replacement, where k-means already runs in our code, and the triggers that would make it worth adding
- [[rlhf-book]]: the free textbook on RLHF, from preference data to DPO and RLVR

## Search for agents

- [[own-searxng-for-agents]]: your own SearXNG with a Tavily-shaped API as web search for Claude Code, and the engine lessons with numbers
- [[dns-320l-openwrt-without-uart]]: an old D-Link DNS-320L NAS moved to OpenWrt 25.12 with no serial cable, by un-marking one read-only partition in Alt-F's device tree
- [[zero-trust-private-network]]: a private network on Cloudflare Zero Trust instead of a VPN: tunnels, Access logins for people and agents, SSH without keys, WARP private IPs

## Design references

- [[design-inspiration-sources]]: a viral list of 17 AI-design sites checked one by one; mobbin, 60fps (with an MCP), beui, posts.design and iconly are worth keeping
- [[multi-brand-design-system]]: several products on one design system without looking alike: a shared base, one brand file each read by web, app, films and the design tool, three token layers, gates on the result

## The terminal

- [[tv-terminal-search]]: a fuzzy finder over this wiki, docs and stacks

## Google accounts for agents

- [[gmail-cli-several-mailboxes-gws]]: several Gmail mailboxes for a coding agent with the gws CLI, read-only, and the 7-day OAuth Testing trap
- [[youtube-channels-from-terminal]]: upload and manage YouTube channels with the Data API, quota math, one token per channel
