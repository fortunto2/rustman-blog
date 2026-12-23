---
type: concept
title: "dano -- media stream checksums via ffmpeg"
description: "Rust CLI that checksums the media streams inside a file, so renamed, retagged or remuxed copies match; lossy re-encodes do not."
created: 2026-04-14
tags: [rust, ffmpeg, media, tools, open-source, video]
publish: true
source_url: "https://github.com/kimono-koans/dano"
index_line: "dano: media stream checksums via ffmpeg. Same hash after rename, retag or stream-copy remux (-c copy); a lossy re-encode changes it (checked 2026-12-24, ffmpeg 9.0.2); --decode matches lossless re-encodes. Duplicate detection"
cover: https://rustman.org/covers/dano-media-checksums.webp
updated: 2026-12-24
---

# dano

Rust CLI wrapper for ffmpeg. Checksums internal media streams, not file containers. The hash stays the same when you rename a file, change metadata, or repackage MKV to MP4.

```bash
dano -w 'video.mkv'
# murmur3=2f23cebfe8969a8e11cd3919ce9c9067

ffmpeg -i 'video.mkv' -metadata author="Me" -c copy 'video.mp4'   # -c copy: without it ffmpeg re-encodes
dano -w 'video.mp4'
# murmur3=2f23cebfe8969a8e11cd3919ce9c9067  ← same hash
```

## Modes

- **write** -- generate and store checksums (xattrs or hash files)
- **test** -- verify stored checksums
- **duplicates** -- find duplicate media by stream content
- **print/dump** -- inspect checksum data

## Why this matters for video apps

Whole-file checksums (md5, sha256) break when you touch metadata or change containers. dano hashes the bitstream, the video and audio data inside. A lossy re-encode writes a new bitstream and a new hash: checked on 2026-12-24 with ffmpeg's `streamhash`, a `-c copy` remux kept both stream hashes and a re-encode changed both.

**Duplicate detection across sources:** copies that were only renamed, retagged or remuxed match. Copies a messenger or cloud service recompressed do not; those need perceptual matching.

**Verification after processing:** ffmpeg pipeline ran, did the output stream survive intact? dano checks without re-encoding.

## Ideas for Life2Film

Life2Film imports thousands of videos from phones, cloud, messengers. Duplicates are everywhere.

1. **Import dedup** -- hash streams on import, skip files with known hashes. One video remuxed into 3 containers = 1 entry in the library
2. **Integrity check** -- after proxy generation or montage export, verify source streams weren't corrupted
3. **Smart merge** -- user has videos on iPhone + Google Photos + local backup. Stream hashes unify them into one timeline without duplicates

**Implementation:** dano is CLI-only (173 stars, MPL-2.0). Better to take the approach (ffmpeg stream hashing via `-f hash`) and build it as a Rust module directly. The core idea is ~50 lines of ffmpeg invocation.

## Hash algorithms

murmur3 (default, fast), MD5, SHA256, SHA512, adler32, CRC32. `--decode` mode hashes decoded output for lossless format verification (FLAC → ALAC).

## Links

- [GitHub](https://github.com/kimono-koans/dano)
- Inspired by hashdeep, md5tree, ffmpeg
