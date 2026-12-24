---
type: concept
title: "Website forms delivered into a shared inbox"
description: "How to build contact, security-report and lead forms so people, no-JS browsers and AI agents all reach the same inbox conversation, without losing a submission or opening a spam hole."
created: 2026-12-05
updated: 2026-12-24
tags: [forms, email, inbox, agents, mcp, anti-spam, design]
index_line: "Forms into a shared inbox: one pipeline behind every door (hosted no-JS page, plain POST, embed script, agent JSON, MCP tool, /.well-known discovery); store first, deliver with an idempotency key, cron retry; honeypot answered as success; captcha only where a browser can run it, per-network hourly limits where it can't; Reply-To = submitter so the inbox reply reaches them."
publish: true
cover: https://rustman.org/covers/forms-into-shared-inbox.webp
---

# Website forms delivered into a shared inbox

A form's job ends when a person in the team can answer it from the place they already answer
everything. So deliver the submission as an email into the shared inbox, with Reply-To set to the
submitter, and let the inbox do status, tags, notes and replies. Building a second inbox for forms
is the mistake.

## The rules

1. **One pipeline, many doors.** People with JS, people without JS, and agents are different doors
   into the same `accept()`: same validation, same content rules, same storage. A door may add a
   gate (captcha, origin, limits); it may never store or send on its own.
2. **A form must work without JS.** A hosted page with a plain `<form method="post">` and a 303
   answer. The embed script is an enhancement over a link to that page, so a blocked script still
   leaves a working path.
3. **Captcha only where it can run.** Turnstile/reCAPTCHA on the browser door. The no-JS door and
   the agent door can't solve one: hold them to a per-network hourly limit (store a salted daily
   hash, not the IP), a daily cap per form for agents, and stricter text rules (minimum words).
4. **The honeypot answers "sent".** Telling a bot it was caught teaches it which field to skip.
5. **Store first, deliver later.** Write the row, then deliver in the background with an
   idempotency key equal to the row id; a cron retries what wasn't taken. A downstream outage
   then costs a delay, never a lost report, and a retry never doubles it.
6. **Dedupe on meaning, not bytes.** Same form + same address + same text (case and whitespace
   normalized) inside N days is one submission; answer "already have it".
7. **Agents get a described door.** `GET /f/<id>.json` with a JSON Schema of the fields and the
   rules, `/.well-known/forms.json` listing all, and an MCP tool `submit_form`. An agent that can
   read the rules sends fewer bad requests than one that guesses.
8. **CORS only for the form's own sites.** The JSON browser door answers CORS for its listed
   origins, nobody else; a server-side agent sends no Origin and goes through the agent door.
9. **Thresholds per form.** A security report legitimately carries many links; a lead form doesn't.
   Content rules are code, the numbers live on the form.
10. **The side effects are the inbox's.** Thank-you mail, tagging and routing are inbox automations
    on an event the service records, not code in the form service.

11. **A confirmation mail can be aimed at a stranger.** A bot signs other people up and your domain
    floods them. Check the captcha on the server before storing or mailing, and refuse when the check
    itself fails; check its hostname and action if sites share a widget. Then send one confirmation
    per address a day, whichever door it came through, and answer "check your inbox" either way. An
    hourly cap alone does not stop this: a bot at five an hour stays under it.

## Trade-off to know

Delivering by email means the conversation's sender is the form's address, not the person's;
Reply-To carries the person. Inboxes that pick the contact from `From` show the form as the contact
unless they learn to read Reply-To for their own sending addresses.

## Checklist for an existing form

- Works with JS off? Returns somewhere a person can read the result?
- What happens to a submission when the delivery target is down for an hour?
- Can an agent find the field list without scraping HTML?
- Does a filled honeypot get a success answer?
- Is the IP stored? (It doesn't need to be.)
- Does the inbox's receiving domain also send? A reply goes out from the address the message came
  to; a receive-only domain makes every answer fail at the first reply, not at setup.
- Sending-only and receiving subdomains: `v=spf1 -all` on the name, SPF on the MAIL FROM host,
  DMARC at quarantine from day one (nothing else sends as a fresh subdomain).
