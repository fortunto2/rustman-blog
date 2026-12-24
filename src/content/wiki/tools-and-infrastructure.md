---
type: hub
title: "Tools and Infrastructure"
description: "The libraries, CLIs, compute and model providers I use or evaluated for building alone: Rust tooling, storage, cheap compute, LLM credits, and the terminal."
created: 2026-11-01
updated: 2026-12-24
tags: [hub, tools, infrastructure, rust, cli, llm]
publish: true
index_line: "Hub: tools + infra. Rust (actix, awesome-rust, dano media checksums, deepwiki-rs C4 docs, RustFS 2.3x MinIO on small objects, JS toolchain rewritten in Rust/Go 10-100x), compute & models (measured burst CPU/GPU prices, LLM free tiers and startup credits, Codex OAuth proxy, RLHF book), terminal (tv fuzzy finder). Where things run: infra-two-tools"
cover: https://rustman.org/covers/tools-and-infrastructure.webp
---

# Tools and Infrastructure

What sits under the products: libraries I build on, tools I run every day, and where compute and
model calls come from when the budget is one person's. How little infrastructure I actually run is
in [[infra-two-tools]]; my own open-source tools are on [/projects/](/projects/).

## Rust

- [awesome-rust](https://github.com/rust-unofficial/awesome-rust): the community catalog of Rust libraries (62k stars, Dec 2026); it shows build status, so an abandoned crate is visible
- [actix](https://github.com/actix/actix) (9.3k stars, Dec 2026): typed actors with supervision, one actor per user, order or session. For actors across machines, [kameo](https://github.com/tqwewe/kameo) has distributed messaging built in; [ractor](https://github.com/slawlor/ractor) is the Erlang-style option
- [[dano-media-checksums]]: checksums of the media streams, stable across renames and container swaps
- [[auto-montage-principles]]: the five jobs of any auto-montage engine, six principles from building one, and how an agent calls Life2Film's engine through Studio's MCP door
- [deepwiki-rs](https://github.com/sopaco/deepwiki-rs) (Litho): C4 architecture docs with Mermaid diagrams generated from a codebase, can run in CI
- [[rustfs-object-storage]]: S3-compatible storage, 2.3x faster than MinIO on small objects
- [[native-frontend-toolchain]]: the JS toolchain rewritten in Rust and Go, 10 to 100 times faster

## Compute and models

- [[cloud-models-now]], [[local-models-now]], [[agent-stack-now]]: what I use now, one pick per job (living pages, rewritten in place)
- [[cheap-compute-cpu-gpu]]: measured prices for burst CPU, a small CUDA job and single-GPU training
- [[llm-providers-credits]]: free tiers and startup credits
- [[cartesia]]: speech synthesis, transcription and voice agents; the 12-month startup grant and where it goes
- [[codex-oauth-proxy]]: history note on calling a ChatGPT subscription as an API, and what still holds about its tokens
- [[gemini-decisions-api]]: a hosted model that answers yes/no, choice and rubric questions with calibrated probabilities
- [[e-means-kmeans-replacement]]: Meta's k-means replacement, where k-means already runs in our code, and the triggers that would make it worth adding
- [[rlhf-book]]: the free textbook on RLHF, from preference data to DPO and RLVR

## Search for agents

- [[own-searxng-for-agents]]: your own SearXNG with a Tavily-shaped API as web search for Claude Code, and the engine lessons with numbers
- [[dns-320l-openwrt-without-uart]]: an old D-Link DNS-320L NAS moved to OpenWrt 25.12 with no serial cable, by un-marking one read-only partition in Alt-F's device tree
- [[mac-to-nas-over-usb-c]]: a Mac and a Linux NAS joined by one USB-C cable at 2.0 to 2.8 Gbit/s, by changing 14 bytes in the NAS's own network driver
- [[zero-trust-private-network]]: a private network on Cloudflare Zero Trust instead of a VPN: tunnels, Access logins for people and agents, SSH without keys, WARP private IPs

## Design references

- [[design-inspiration-sources]]: a viral list of 17 AI-design sites checked one by one; mobbin, 60fps (with an MCP), beui, posts.design and iconly are worth keeping
- [[multi-brand-design-system]]: several products on one design system without looking alike: a shared base, one brand file each read by web, app, films and the design tool, three token layers, gates on the result

## The terminal

- [[tv-terminal-search]]: a fuzzy finder over this wiki, docs and stacks

## Mail

- [[mail-domains-for-a-product]]: the mail subdomains of a product, so letters arrive, replies work and nobody can send as you
- [[self-hosted-email-on-mailroom]]: newsletters, forms and a shared inbox on Cloudflare Workers and Amazon SES
- [[forms-into-shared-inbox]]: contact and security-report forms that people, no-JS browsers and agents can all use
- [After the RSA panic: the 1024-bit keys that still sign your email](https://superduperai.co/blog/dkim-census-2026/): how many domains still sign with weak RSA keys, and how to check yours
- [[solomail-local-gmail-index]]: three Gmail boxes in one local SQLite index that agents search

## Google accounts for agents

- [[gmail-cli-several-mailboxes-gws]]: several Gmail mailboxes for a coding agent with the gws CLI, read-only, and the 7-day OAuth Testing trap
- [[youtube-channels-from-terminal]]: upload and manage YouTube channels with the Data API, quota buckets, one token per channel
