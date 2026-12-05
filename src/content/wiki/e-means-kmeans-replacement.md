---
type: concept
title: "e-means: Meta FAIR's mini-batch replacement for k-means, and where we could use it"
description: "What e-means is (Faiss 1.16.0, arXiv 2611.09501), the authors' numbers, and an honest map of where it would and would not help our own tools, from the evolutionary novelty filter to the mail index."
created: 2026-12-04
tags: [clustering, triggers, k-means, faiss, embeddings, vector-search, meta, shinka, solograph]
source_url: "https://arxiv.org/abs/2611.09501"
publish: true
learned_from: "4935bdde-776d-44c2-a752-b096f4bac37b (4 Dec 2026, discovery-lab gnfs-gpu: asked whether the new Faiss k-means replacement could speed up GNFS sieving; it cannot, but it fits other tools)"
index_line: "e-means (Meta FAIR, Bessa et al., arXiv 2611.09501 v2 27 Nov 2026; Faiss 1.16.0, `from faiss.contrib.e_means import Emeans`): mini-batch k-means with exponential moving averages, batch and step size set by fitted scaling laws, so k is the only setting. Authors' figures: beats Lloyd's 25-epoch loss in 0.7-1.6 epochs (12-102x GPU wall clock), DINO10B into 16M clusters in 1.5 epochs. Not independently replicated, not run by us. Our use: none needed at current sizes (<=10^5 vectors); would matter for a Shinka archive map or a vector index past ~10^6; the mail index (433k messages) is grouped exactly by sender, 85% in the top 1,000. Not for GNFS (no vectors there)."
cover: https://rustman.org/covers/e-means-kmeans-replacement.webp
---

# e-means: Meta FAIR's mini-batch replacement for k-means

## Definition

k-means groups vectors around `k` centres. Lloyd's version scans the whole dataset before
every centre update and runs 20-50 passes. **e-means** (Bessa et al., Meta FAIR) updates in
small mini-batches instead: every cluster keeps a count and a vector sum, each faded by an
exponential moving average, and the centre is their ratio. Fitted scaling laws set batch
size and step size from the data size, `k` and the epoch budget, so `k` and the number of
epochs are the only settings. It also changes initialisation, revives dead clusters by
splitting big ones, and finishes on each cluster's exact mean.

It ships in Faiss 1.16.0 (10 Nov 2026): `from faiss.contrib.e_means import Emeans`,
`Emeans(d, k, nepochs=T).train(x)`; NumPy and PyTorch are supported.

## Numbers

All are the authors' figures; no independent replication was found on 4 Dec 2026, and we
have not run it.

- Beats Lloyd's loss at 25 epochs in **0.7-1.6 epochs** (arXiv v2, 27 Nov 2026), which the
  abstract turns into **12-102x** GPU wall-clock against state-of-the-art k-means code.
  The first announcement said 1.4-2.6 epochs and 10-45x; v2 changed the numbers, so quote
  the version.
- 10 billion DINO embeddings into 16 million clusters in 1.5 epochs (approximate assignment),
  with a loss below Lloyd's at 25 epochs.
- Dead clusters, as reported in a press summary of the paper (not checked in the paper):
  0.1-0.3% of clusters at 1M vectors and k=16,384.

## Rule: when it earns a place in our stack

The gain is passes over the data, so it matters when the data does not fit a few seconds of
Lloyd. Our own corpora are small (counts measured on 4 Dec 2026):

| Place | Size now | Clustering today | e-means? |
|---|---|---|---|
| [[solomail-local-gmail-index]] | 433,703 messages in 3 boxes (l2f 400k, rs 25k, sd 8k), 23,183 senders; measured 4 Dec 2026 | none, no vectors; triage groups by sender, Jev judges new inbox mail one message at a time (98 verdicts, 568 inbox messages unjudged) | no: the top 100 senders carry 61% of mail and the top 1,000 carry 85%, so grouping by sender is exact and free. The one candidate is the long tail (~65k messages, 22k senders): cluster by embedding, judge one message per cluster. At 65k vectors plain Faiss k-means takes seconds; the cost is embedding the mail, which nothing does today |
| [[project-solograph]] KB, sessions, sources | 222 wiki pages, 2,101 sessions, 135,453 source chunks (959 videos) | none: BM25 only, embeddings removed 26 Oct 2026 (slow, stale, ranked junk first); vectors exist only in [[graphify-vs-solograph]]'s comparison (MLX e5-small) | no: there are no vectors to cluster. It would need embeddings back first, and a 10^5 index trains IVF in seconds with Lloyd |
| [[shinka-evolve]] novelty filter | archive of tens to hundreds of programs | pairwise cosine against a threshold (0.95 here, 0.99 upstream) | maybe: cluster the archive into niches and sample parents across clusters. Untested idea; at this size plain k-means takes milliseconds |
| [[math-autoresearch-competitions]] run logs | thousands of attempts | none | maybe: cluster failed attempts by embedding to see which dead ends repeat. Same size caveat |

So the honest rule: **do not add it until a corpus passes ~10^6 vectors or a job spends
minutes in clustering.** At our sizes the bottleneck is the embedding model, not k-means.

## Where k-means already runs in the portfolio (grep, 4 Dec 2026)

| Code | What it clusters | Size | Verdict |
|---|---|---|---|
| video-analyzer `crates/va-features/src/dominant_colors.rs` | sampled RGB pixels of one frame into a small palette (`kmeans_rgb`) | hundreds of points, d=3 | no: microseconds per frame already |
| video-analyzer `scripts/quantize_coreml.py`, voxlog `tools/gigaam/quantize.py` | Core ML weight palettization, `OpPalettizerConfig(mode="kmeans")`, 6 and 8 bits | millions of weights, but d=1 per tensor | no: one-dimensional k-means has exact sorted/DP algorithms, and coremltools owns this step |
| voxlog FluidAudio diarizer (`KMeansClustering`, `VBxClustering`, `AHCClustering`) | speaker embeddings of one recording | tens to hundreds | no: third-party, tiny |
| catalog_api `backend/tasks/create_index.py` (2022) | Faiss `IndexIVFFlat`, 100 lists, d=512 | product catalog | the textbook case: IVF training *is* k-means. Dormant project |
| automem `consolidation.py` (2025) | memories by embedding, DBSCAN | small | no: DBSCAN, not k-means |

## Triggers: when to come back to this page

Pull e-means in when one of these becomes true, and measure Lloyd (`faiss.Kmeans`) first:

1. **A vector index past ~10^6 rows comes back.** Faiss IVF/PQ needs k-means to train its
   lists and codebooks; that is where e-means' 12-102x lands directly. Candidates: embeddings
   returning to solograph (sources already hold 135k chunks), a catalog/search product like
   catalog_api, a cross-user index in a product.
2. **Life2Film clusters frames or clips across users.** Scene dedup, "best shot" picks and
   look-alike moments per user are small; a server-side map of everyone's frame embeddings
   (moments, styles, music matches) reaches 10^6-10^9 vectors fast. That is the DINO-scale
   setting the paper was built for.
3. **Judging or labelling by representative.** Any loop that pays an LLM per item (solomail's
   Jev verdicts, triage of feedback, support mail, Reddit/ProductHunt scrapes) can cluster
   first and ask once per cluster. The clustering only needs e-means when items pass ~10^6;
   below that the saving is in the LLM calls, and plain k-means does the grouping.
4. **Dataset curation before training.** Balanced sampling across clusters (the
   DINOv2/SSL-data recipe: cluster the pool, take evenly from each) for any model we train or
   fine-tune on scraped data (/solo:open-dataset, /solo:model-shrink distillation sets).
5. **A clustering job shows up in a profile as minutes.** The general rule below.

## Exceptions

- **GNFS sieving** (the project that raised the question): nothing to cluster. The siever
  walks arithmetic progressions in a lattice and writes hits to buckets; the one
  nearest-neighbour use in lattice cryptanalysis (approximate search in SVP sieves such as
  G6K) belongs to a different sieve, for lattice schemes, not for RSA. See the cost work in
  `docs/gnfs-gpu/JOURNAL.md` of the discovery-lab repo.
- **Weight palettization** (Core ML `mode="kmeans"`) is k-means on scalars: d=1 has exact
  and near-linear algorithms, so a mini-batch method buys nothing.
- Picking special-q by expected yield looks like clustering but is a smooth regression on
  the measured yield per window; k-means adds nothing there.

## Learned from

Asked on 4 Dec 2026 whether Meta's new k-means replacement could speed up the GNFS GPU
sieve. Read the arXiv abstract (v2) and a press summary; the answer is no for the sieve,
and the table above is what is left of the idea. To test the Shinka niche idea: take a
finished run's archive, embed with the same `nomic-embed-text`, and compare `Emeans` against
`faiss.Kmeans` on time and on whether the clusters line up with the scores.
