---
type: concept
title: "Token-efficient web requests — HTTP Accept header trick for agents"
description: "Ask for markdown with the Accept header: many documentation sites answer with it, GitHub repo pages, Reddit, Stack Overflow and Wikipedia did not in a December 2026 test, so keep a converter and a token budget."
created: 2026-04-09
tags: [agents, tokens, web, optimization, context-engineering, rust]
publish: true
index_line: "Agent web fetch: send Accept: text/markdown first. Tested 2026-12-24: markdown from docs.github.com, developers.cloudflare.com, nextjs.org/docs, docs.anthropic.com, cloudflare.com (254-1375 KB HTML vs 3-25 KB md); HTML from GitHub repo pages, reddit.com, wikipedia; Stack Overflow 403. Else html2text, then truncate to a token budget"
cover: https://rustman.org/covers/token-efficient-web-requests.webp
updated: 2026-12-24
---

# Token-Efficient Web Requests for AI Agents

A full HTML page with scripts, styles and navigation can take tens of thousands of tokens. Three cheap steps cut that: ask for markdown, convert what comes back as HTML, truncate to a budget.

## 1. Ask for markdown (content negotiation)

```
Accept: text/markdown, text/plain, text/html;q=0.9
```

It costs nothing to send, but only some sites answer. Tested with `curl` on 2026-12-24, bytes downloaded with `text/html` against bytes with the header above:

| Page | HTML | With the header |
|---|---|---|
| docs.github.com/en/get-started | 254 KB | markdown, 25 KB |
| developers.cloudflare.com/workers/ | 224 KB | markdown, 7 KB |
| nextjs.org/docs | 457 KB | markdown, 4 KB |
| docs.anthropic.com/en/docs/intro | 722 KB | markdown, 17 KB |
| www.cloudflare.com | 1,375 KB | markdown, 3 KB |
| github.com repository pages | 322-435 KB | still HTML |
| reddit.com/r/rust | 8 KB | still HTML |
| en.wikipedia.org article | 368 KB | still HTML |
| stackoverflow.com question | 403 | 403 |

These are raw bytes, so the gain over a good HTML converter is smaller than the table suggests. The practical rule: expect markdown from vendor documentation sites, not from code hosts, forums or wikis. For those, use their API or raw file URL.

## 2. Convert the rest

```python
import requests
from html2text import html2text

headers = {"Accept": "text/markdown, text/plain, text/html;q=0.9"}
response = requests.get(url, headers=headers)

if "text/html" in response.headers.get("content-type", ""):
    content = html2text(response.text)  # strip tags, keep structure
else:
    content = response.text
```

The `/extract` endpoint of [[own-searxng-for-agents]] does the same two steps as a service.

## 3. Truncate to a budget

```python
MAX_TOKENS = 8000
content = content[:MAX_TOKENS * 4]  # rough character estimate
```

A tokenizer cuts precisely.

## Related

- [[context-engineering]]: the same rule, applied to external data
- [[cheap-model-delegation-boundary]]: the other way to spend fewer tokens on a large input, a cheap model summarises it, at 10-30s per call and without line numbers
- [[project-openai-oxide]]: transport settings for API latency, a separate saving
