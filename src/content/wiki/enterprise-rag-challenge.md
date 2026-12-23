---
type: concept
description: "Enterprise RAG Challenge results: the winner used dense retrieval, second and third used no embeddings."
title: "Enterprise RAG Challenge — what actually wins in production RAG"
created: 2026-04-08
updated: 2026-12-24
tags: [rag, agents, structured-output, sgr, competition, patterns]
publish: true
source_url: "https://abdullin.com/erc/"
index_line: "ERC Round 2: #1 (123.7) used FAISS + OpenAI embeddings with LLM reranking; #2 (121.6) and #3 (117.5) used no embeddings; #1 and #3 describe Structured Outputs / CoT, #1 adds a router"
cover: https://rustman.org/covers/enterprise-rag-challenge.webp
---

Rinat Abdullin's Enterprise RAG Challenge: teams build AI systems to answer 100 questions about 100 annual reports (largest PDF: 1047 pages). Real production RAG, not toy demos.

## Key finding: embeddings are optional for a top result

#1 and #3 describe Structured Outputs / CoT; the #2 write-up does not mention them. The winner retrieved with embeddings (FAISS and OpenAI) and reranked with an LLM. #2 and #3 used **no vector database at all**: query expansion plus LLM search, or ontologies. So embeddings are optional for a top result, not beaten.

**Top-1 (Ilia Rice, score 123.7):** Dense retrieval + Router pattern + LLM reranking + Custom Chain-of-Thought with Structured Outputs + Self-Consistency with Majority Vote. Model: o3-mini. 49 minutes to build.

**Top-2 (Emil Shagiev, score 121.6):** Multi-step WITHOUT vector embeddings. Query expansion → cheap LLM search → expensive LLM answer → refinement. Models: gpt-4o-mini + gpt-4o + o3-mini. 55 minutes.

**Top-3 (Dmitry Buykin, score 117.5):** Dynamic Structured Output with SEC EDGAR ontologies. No embeddings, no vector DB. CBOW similarity for majority selection. Model: gpt-4o. 8 hours.

## Winning patterns

| Pattern | Used by | Effect |
|---------|---------|--------|
| **Structured Outputs** | 7/10 top solutions | Forces valid response format, eliminates parsing errors |
| **Router pattern** | #1, #6, #8 | Delegates to specialized agents by query type |
| **Query expansion** | #2, #3, #6 | Broader search coverage without better embeddings |
| **LLM reranking** | #1, #6 | LLM scores relevance better than cosine similarity |
| **Multi-agent** | #8, #9 | Delegation manager + expert agents + aggregator |
| **Self-consistency** | #1 | Generate multiple answers, majority vote |
| **Parent document retrieval** | #1 | Full page context, not just chunk |

## What failed

- Single-model without delegation
- Direct query-to-response without validation
- Simplified embeddings without reranking
- No structured output validation
- Binary page checks (yes/no instead of scoring)
- Over-reliance on OCR without context

## Implications for agent architecture

My reading, not something the challenge tested: **SGR (Schema-Guided Reasoning)** is a strong base for this kind of RAG, as #1 and #3 show. The steps:

1. Define output schema first (what do we need to extract?)
2. Route query to appropriate strategy (what kind of question is this?)
3. Retrieve with expansion (don't trust single embedding match)
4. Rerank with LLM (cosine similarity is not relevance)
5. Generate with structured output (force valid format)
6. Validate with self-consistency (multiple runs, majority vote)

This maps directly to the tool calling pipeline: schema defines the contract, constrained decoding ensures compliance, post-processing validates.

**Local/offline solutions also competitive:** Swisscom (107.8) with Llama 3.3-70b fully offline, several teams with Qwen-2.5-72b and DeepSeek-R1 variants. Privacy-first RAG is viable.

- [[schema-guided-reasoning]] — SGR is the core winning pattern: schemas first, then reasoning
- [[tool-calling-four-layers]] — structured outputs in RAG = same constrained decoding from tool calling layer 3
- [[rag-patterns]] — challenge validates: dense retrieval plus LLM reranking won, two no-embedding pipelines came close
- [[context-engineering]] — router pattern = context engineering for retrieval: right context for right query
- [[harness-engineering-summary]] — winning teams iterate fast (49 min to solution) because harness is solid
- [[sgr-deep-dive]] — deep dive into SGR patterns used by ERC winners
- [[deepeval-llm-testing]] — RAGAS-shaped metrics (faithfulness, contextual recall, answer relevancy) quantify exactly what ERC winners optimised. Without measuring, you can't replicate
- [[hackathons]]: the competitions I entered, and the lessons that repeat
