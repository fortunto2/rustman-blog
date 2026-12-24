---
type: guide
title: "Our email stack: self-hosted Mailroom on Cloudflare and Amazon SES"
description: "How a one-person company runs newsletters, transactional mail, website forms and a shared inbox on an open-source Resend-style app (Mailroom) hosted on Cloudflare Workers, sending through Amazon SES, with the dashboard behind Cloudflare Zero Trust and every send by an agent behind a human approval."
created: 2026-12-06
updated: 2026-12-24
tags: [email, mailroom, ses, cloudflare, zero-trust, warp, forms, analytics, agents]
related: [mail-domains-for-a-product, forms-into-shared-inbox]
source_url: "https://github.com/RVP97/mailroom"
index_line: "Our email stack: Mailroom (open-source, Resend-style) on Cloudflare Workers + D1, sending through SES; one organization, a brand per product; dashboard behind Zero Trust (WARP-enrolled devices), only machine doors with their own auth outside it; scoped keys per job; agent sends behind a Touch ID approval; forms and sign-ups land in the same inbox; events reach analytics without addresses; SES's own reputation numbers decide, not the app's counters."
publish: true
cover: https://rustman.org/covers/self-hosted-email-on-mailroom.webp
---

# Our email stack: self-hosted Mailroom on Cloudflare and Amazon SES

We send newsletters and product mail for several products, take replies and website forms into one
inbox, and let AI agents help with all of it. The whole thing runs on infrastructure we already pay
for: Cloudflare Workers and Amazon SES, at SES prices (cents per thousand emails).

## The parts

- **[Mailroom](https://github.com/RVP97/mailroom)** by RVP97 (MIT), an open-source, Resend-compatible
  email app (API, dashboard, inbox, automations, newsletters, sign-up forms), on Cloudflare Workers
  with D1. Mail goes out and comes in through Amazon SES. We run a thin
  [fork](https://github.com/fortunto2/mailroom): our own changes are few and listed in its
  [FORK.md](https://github.com/fortunto2/mailroom/blob/main/FORK.md), and the generally useful ones go upstream as pull requests; a weekly job test-merges upstream in a throwaway worktree and reports green, red or
  conflicts before anything touches the real branch.
- **One organization, a brand per product.** A brand has its own SES tenant, reputation, domains,
  suppressions, contacts and inbox, so one product's bad week never pauses another's mail. One login
  and one set of keys cover them all. A separate organization only makes sense for a product with its
  own people or its own cloud account.
- **Two subdomains per brand**: one that sends newsletters, one that receives and answers. The DNS
  rules (SPF, DKIM, DMARC, MAIL FROM) are in [[mail-domains-for-a-product]].
- **A forms service** next to it, a small Worker: website, no-JS and AI-agent forms all end as one
  email into the brand's inbox, with Reply-To set to the person ([[forms-into-shared-inbox]]).

## Access: Zero Trust in front, own auth behind

- **The dashboard sits behind Cloudflare Zero Trust.** Our devices are enrolled with the WARP client
  in our Zero Trust organization; a browser that is not one of them meets the Access login and never
  reaches the app's own sign-in page.
- **Only machine doors stay outside Access, and each has its own lock:** the API (a bearer key),
  the provider's event webhooks (a signature), public sign-up pages (double opt-in and rate limits),
  and the MCP endpoint for agents (the app's own OAuth, which still requires a signed-in human to
  approve the connection). Nothing that a person clicks through is outside Access.
- **WARP has a cost on the road**: captive portals in hotels and planes need an exception, so
  connectivity rules live in the device profile, not in habits.

## Keys: one job, one key

- A website gets a **sending key limited to one domain**; it can send from that domain and nothing
  else, and it lives only in that site's secrets.
- **Full keys** (domains, brands, automations) stay in the OS keychain behind a small secrets CLI
  that never prints them, with a registry of where each is used and when it rotates.
- **Agents never send to people on their own.** A hook in front of every tool that can send (the MCP
  server, the CLI, direct HTTP calls) opens a native window with recipients, subject and text; it goes
  out only after Touch ID. Bulk sends are marked red, one-off replies yellow, tests green.

## Sign-ups and forms

- A site collects an address on its own server and hands it to Mailroom's sign-up form with its
  sending key; Mailroom sends the confirmation (double opt-in) and puts the confirmed address in a
  segment. The site's bot check stays on the site; the app's per-IP limit doesn't count every visitor
  as the site's one server.
- One-off transactional asks ("email me the app link") are a single email with strict limits per
  address, per network and per day, answered the same way when over a limit so the form can't be
  used to mail strangers.

## Measuring

- Mailroom's webhooks feed our own analytics as events (sent, delivered, opened, clicked, bounced)
  **without the address**: the email id is hashed with a secret salt. Every send carries a `source`
  tag naming the product, because one webhook serves all brands.
- Links in letters go through our own counted redirect, so a tap is counted before the App Store
  and the store also sees which letter it came from.
- **The send/stop decision reads SES's own reputation metrics**, not the app's counters: tests to the
  SES mailbox simulator once inflated the app's bounce and complaint rates tenfold.
- A daily loop reads per-brand totals and raises an alert past a bounce or complaint threshold; DNS
  is checked with our own mail-auth checker, given the selectors the provider really signs with.

## Credits

Mailroom is [RVP97/mailroom](https://github.com/RVP97/mailroom); everything above that is about the
app itself is theirs. Our fork and the pull requests we sent back are at
[fortunto2/mailroom](https://github.com/fortunto2/mailroom).

## What we keep out of pages like this

Account and zone ids, hostnames of admin panels, key names, the exact list of paths outside Access,
and any number that would help someone guess our limits. The design is safe to share; the map is not.
