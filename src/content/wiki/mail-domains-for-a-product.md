---
type: concept
title: "Mail domains for a product: send, receive, authenticate"
description: "How to set up the mail subdomains of a product (newsletters, replies, an inbox) so mail is delivered, replies work and nobody can send as you; checked end to end with a DNS checker that knows the provider's selectors."
created: 2026-12-06
related: [self-hosted-email-on-mailroom, project-solomail, forms-into-shared-inbox]
tags: [email, dmarc, dkim, spf, ses, mailroom, deliverability]
index_line: "Mail domains for a product: news.<d> sends, reply.<d> receives AND sends (a reply leaves from the address the mail came to), MAIL FROM on bounce.<sub>, `v=spf1 -all` on names that are never an envelope, DMARC quarantine from day one on fresh subdomains, apex to quarantine only after listing every sender; check with selectors the provider really uses."
publish: true
cover: https://rustman.org/covers/mail-domains-for-a-product.webp
---

# Mail domains for a product

A product's mail has three jobs: send (newsletters, receipts), receive (replies, forms, support) and
answer from the inbox. Each is a subdomain, so the apex keeps its own mailbox provider and a bad
campaign never touches it.

## Why we did it this way

We moved our products' mail onto one self-hosted app, [Mailroom](https://github.com/RVP97/mailroom)
on Amazon SES ([[self-hosted-email-on-mailroom]]): newsletters, replies and website forms
([[forms-into-shared-inbox]]) all land in one inbox per product. That only works if every piece
agrees on the domains: the site sends from `news.`, people answer to `reply.`, the inbox answers back
from `reply.`, and SES signs all of it. One domain set up for receiving but not for sending, and the
whole loop breaks at the first reply, which is how we found rule 1 below. Checking it all by hand
across a dozen domains is where the checker came in.

## How we check: solomail

[solomail](https://github.com/fortunto2/solomail) ([[project-solomail]]) is our local Gmail index,
and `solomail auth <domains>` checks a domain's SPF, DKIM, DMARC and MX the way a receiving server
reads them, with one line per finding and a fix. Two flags exist because of SES:
`--selectors a,b` for the provider's random DKIM selectors, and `--headers <file>` to take the
selector straight from the `DKIM-Signature` of a mail you received. One run over all our domains
found apexes at `p=none`, subdomains without SPF and an old provider's 1024-bit key; the rules
below are what we fixed.

## The rules

1. **`news.<domain>` sends, `reply.<domain>` receives and sends.** An inbox answers from the address
   the mail came to, so a receive-only domain lets every message in and fails at the first reply
   ("domain not added", 403), not at setup. Found on two brands at once (2026-12-05).
2. **MAIL FROM on its own host** (`bounce.<sub>`: MX to the provider's feedback host + its SPF).
   The provider then aligns SPF as well as DKIM, and bounces don't land on the sending name.
3. **`v=spf1 -all` on every name that is never an envelope sender** (`news`, `reply`, a forms
   subdomain): a checker reads "no SPF" as an open door, and it costs nothing.
4. **DMARC `p=quarantine` from day one on a fresh subdomain**, with `rua` to a report address:
   nothing else sends as it, so there is nothing to learn at `p=none`.
5. **The apex goes to quarantine only after listing its senders**: SPF includes, DKIM selectors
   found, SMTP settings in code (auth mails, billing, CRM). A forgotten sender's mail goes to spam.
   No other sender found → move it; `p=none` forever is the common failure.
6. **Check with the selectors the provider really signs with.** SES (Easy DKIM) uses random
   tokens, so a checker trying common selectors says "no DKIM" on a domain that passes. Pass them
   (`--selectors`) or a raw received mail (`--headers`); only the first of SES's three keys may hold
   a value.
7. **Two products, two brands of one account**, not two accounts, while one person runs both:
   reputation, domains, suppressions and contacts are per brand; login and keys are shared.
8. **Tag every send with the product** (`source`): a webhook shared by brands files untagged mail
   under the default one.

## Pitfalls measured

- A DNS API can answer "updated" a minute before its own nameservers serve the new record: read the
  authoritative NS before calling a change wrong.
- A provider's 1024-bit DKIM key (an old transactional provider's default) is flagged by any modern
  checker; when the provider is unused, move the mail and delete its records, don't rotate.

## Checklist

- `solomail auth <d> --selectors <tokens>` ([solomail](https://github.com/fortunto2/solomail)) → "ok" for apex, news, reply.
- Sandbox send from the reply address answers `would_send: true`.
- One real message to your own inbox lands as a conversation with Reply-To intact.
