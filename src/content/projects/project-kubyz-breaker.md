---
type: project
description: "Open-source firmware for the M-VAVE FM-1 that chops breaks played on the Bashkir kubyz (mouth harp): long melodic pieces, rests and vowel-true swaps instead of 16th-note clicks. 13 modes from rave to ambient, stems over USB, a free royalty-free sound pack, and a Claude skill that plays it."
title: "KUBYZ BREAKER — a break chopper for the FM-1 played on the Bashkir kubyz"
created: 2026-11-30
tags: [creative, project, open-source, kubyz, music, firmware, fm-1, hardware, bashkir, claude]
project_type: tool
publish: true
source_url: "https://github.com/fortunto2/kubyz-breaker"
github: fortunto2/kubyz-breaker
index_line: "KUBYZ BREAKER: open-source FM-1 firmware that chops real kubyz recordings into ambient, house, dub and rave; free royalty-free kubyz sound pack; a Claude skill drives it over USB MIDI"
cover: https://rustman.org/covers/project-kubyz-breaker.webp
---

# KUBYZ BREAKER

Firmware for the M-VAVE FM-1, a pocket synth, that turns it into a break chopper for the Bashkir kubyz. The kubyz
is a mouth harp: one steel reed, and the mouth shapes it into vowels. Chopped into 16ths like an Amen break, all of
that turns into clicks. Here the machine plays longer pieces of a real kubyz recording, leaves rests, and swaps one
piece only for another that says the same vowel, so a phrase stays a phrase.

<video controls preload="metadata" poster="/media/projects/kubyz-breaker/demo-poster.jpg" style="width:100%;max-width:860px;border-radius:8px;margin:1em 0">
<source src="/media/projects/kubyz-breaker/demo.mp4" type="video/mp4">
</video>

## Listen: the album

KUBYZ BREAKER, 13 tracks played live on the FM-1 by this firmware, one take each.

<iframe width="100%" height="450" scrolling="no" frameborder="no" allow="autoplay" style="border-radius:8px;margin:0.5em 0 1em"
src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/2337321633&color=%23111111&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false"></iframe>

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5em 0;clear:both">
<a href="https://github.com/fortunto2/kubyz-breaker/releases/latest" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#111;color:#fff;font-weight:600;text-decoration:none">Download the firmware</a>
<a href="https://github.com/fortunto2/kubyz-breaker/releases/latest" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">Kubyz sound pack (free)</a>
<a href="https://github.com/fortunto2/kubyz-breaker" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">Source on GitHub</a>
</div>

## Try it without an FM-1

The firmware also runs in the browser, with sound: the same code the FM-1 runs, built for the web. From the same
page you can install it on an FM-1 over USB (Chrome or Edge), back up your patterns, or put the FM-1's screen big on
your computer to film it, as in the video above.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5em 0;clear:both">
<a href="https://fortunto2.github.io/kubyz-breaker/emu/" data-sda-event="kubyz_emu_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#111;color:#fff;font-weight:600;text-decoration:none">Play it in the browser</a>
<a href="https://fortunto2.github.io/kubyz-breaker/install/" data-sda-event="kubyz_install_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">Install on your FM-1</a>
<a href="https://fortunto2.github.io/kubyz-breaker/mirror/" data-sda-event="kubyz_mirror_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">Screen mirror</a>
<a href="https://thefirmwarehub.com/firmware/kubyzbreaker/" data-sda-event="kubyz_hub_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">On the Firmware Hub</a>
</div>

## What changed from LOAF BREAKER

It is a GitHub fork of FLEXOR's [LOAF BREAKER](https://github.com/FLEXOR-R/loaf-breaker), a hardcore break chopper.
The fork keeps the machine and changes what it plays and how:

| | LOAF BREAKER | KUBYZ BREAKER |
|---|---|---|
| Breaks | Amen and record breaks | 10 recordings of a real kubyz, my own, a free royalty-free pack |
| Main page knobs | gate, break and drum filters | 13 KUBYZ modes, SPAN, LENGTH, SPACE (FX held: the old ones) |
| Slices | 16ths | an 8th up to a bar, rests, swaps only within a vowel |
| Patterns | empty | 64 built in, made on the kubyz |
| Tuning | as recorded | C# at 120 BPM, the reed's note; kick tail G#1 |
| USB audio | stereo | master + dry break and drum stems |
| Control | on the device | also from a computer or Claude, over USB MIDI |

## What it does

- **13 KUBYZ modes** on the main page's knobs, from RAVE (16ths) through HOUSE, DEEP, DUB and PHRASE to AMBIENT,
  DRIFT and WHOLE (a whole bar of kubyz, every time). Each mode sets how often a long piece plays, how long it is (an
  8th up to a bar), how much silence is left, and whether swaps keep the vowel.
- **Breaks tuned to the reed.** Every built-in break sounds in C# at 120 BPM, the reed's own note; the kick's tail is
  tuned to G#1 so the two agree.
- **Stems over USB.** The FM-1 records as a 4-channel interface: master, the break, the drums.
- **Everything of LOAF BREAKER**, the firmware it is a fork of: a kick synth, drums, a 64-step sequencer, songs with
  drops.

## The sound pack

Every kubyz recording behind the firmware, raw and tuned, Tatar, Bashkir and Yakut, free to use in your own tracks,
commercial included. Credit "kubyz recordings by RUST"; don't resell them as a pack and don't register them with
Content ID ([the licence](https://github.com/fortunto2/kubyz-breaker/blob/main/breaks/LICENSE.md)). All of it is my
own playing.

## Play it from Claude

The repository has a small command-line tool that talks to the FM-1 over USB MIDI, and a Claude Code skill on top of
it. Ask "make it more ambient" and Claude switches the mode, bends the knobs, turns the FX off, picks the next break.

## The kubyz elsewhere

- [[project-kubizbeat|KubizBeat]], the kubyz on the iPhone.
- [[project-shikhans|Shikhans in 3D]]: the kubyz theme over four hills of Bashkortostan, in the browser.
- [[project-superduper-dsp|SuperDuper DSP]]: the Kubyz plugin for your DAW, a synthesized reed and mouth.

Built on [LOAF BREAKER](https://github.com/FLEXOR-R/loaf-breaker) by FLEXOR, CHOPPAH by Laurens Profittlich and
fm1-base by Charles Vestal. Code MPL-2.0.
