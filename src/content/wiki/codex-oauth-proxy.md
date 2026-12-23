---
type: concept
title: "Codex OAuth proxy: the April 2026 way to use a ChatGPT subscription as an API"
description: "A history note on our Rust proxy that turned a ChatGPT subscription into a Chat Completions endpoint, why we stopped needing it, and what still holds."
created: 2026-04-14
expires: 2027-01-06
superseded_by: cloud-models-now
tags: [agents, rust, auth, openai, infrastructure]
publish: true
index_line: "HISTORY. April 2026 Rust proxy (sgr-agent codex_proxy.rs, last commit 2026-03-11, not tested since): ChatGPT OAuth -> chatgpt.com/backend-api/codex/responses, Chat Completions in front. Today the subscription is used through Codex CLI itself (gpt-6.3-astra, called via swarm). Creds may live in the OS keyring, not ~/.codex/auth.json; personal OAuth tolerated, shared subscription gateways not"
cover: https://rustman.org/covers/codex-oauth-proxy.webp
updated: 2026-12-24
---

# Codex OAuth Proxy

**History.** This page describes an April 2026 setup. Today I use the subscription through Codex CLI itself (configured for `gpt-6.3-astra`; other agents call it through my `swarm ask` command), so nothing has to imitate an API. The proxy's last commit is 2026-03-11 and I have not tested it since.

## What it did

```
agent (Chat Completions) -> codex_proxy on localhost
  -> POST chatgpt.com/backend-api/codex/responses
     Authorization: Bearer {OAuth token}, chatgpt-account-id: {from the JWT}
  -> response converted back to Chat Completions
```

It read the refresh token that `codex` login stores, exchanged it at `auth.openai.com/oauth/token`, cached the access token and refreshed it 60 seconds before expiry. Code: [codex_proxy.rs](https://github.com/fortunto2/rust-code/blob/master/crates/sgr-agent/src/providers/codex_proxy.rs).

The reasons then: per-token API bills (about $50 for one full [[agent-bit-pac1]] run), and in April 2026 GPT-5.5 was reachable only with a ChatGPT sign-in. Both the model and that restriction are dated; the current API list and picks are elsewhere ([[cloud-models-now]]).

## What still holds

- **The line OpenAI drew** (as reported in August 2026): signing in with your own account from an official or open-source client is tolerated; turning subscriptions into a shared gateway is not. Anthropic bans the same pattern outright, see [[claude-subscription-boundary]].
- **The token may not be in a file.** Codex can keep it in the OS keyring (`cli_auth_credentials_store = "file" | "keyring" | "auto"` in `~/.codex/config.toml`), so anything that reads `~/.codex/auth.json` must pin `file` or handle the keyring.
- **It grants a lot.** The token carries full workspace permissions. `chmod 600`, never in git.
- **The endpoint is undocumented** and can change without notice.
- A headless box can sign in with the device-code flow instead of a browser callback.

## Plans and limits

As read on 2026-12-24 ([pricing](https://learn.chatgpt.com/docs/pricing)): Plus is $20 a month with per-model limits over five-hour windows; Pro is $100, $200 or $500 with no five-hour limit, and weekly limits may apply. It is not unlimited.
