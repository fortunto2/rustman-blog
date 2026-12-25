---
type: project
description: "Four limestone hills near Sterlitamak in Bashkortostan, rebuilt in 3D from drone footage, open satellite data and old photographs. It runs in the browser: fly, walk or cycle, any hour of the day, eight years from about 1900 to today, including the hill a quarry removed."
title: "Shikhans in 3D: four hills of Bashkortostan, one of them long gone"
created: 2026-12-25
tags: [creative, project, 3d, three-js, webgl, unreal-engine, photogrammetry, bashkir, history, claude]
project_type: experiment
publish: true
demo_url: "https://shikhans.rustman.org/en/"
cover_title: "Shikhans in 3D"
cover_number: "0.36 m"
cover_label: "mean height error of Toratau"
index_line: "Shikhans in 3D (shikhans.rustman.org): Toratau, Kushtau, Yuraktau and the quarried Shakhtau as a three.js world, 28 MB before the start, years 1900-today, plus an Unreal film; techniques: 213 drone frames to a 0.36 m relief, field borders as half-planes, dated ponds"
cover: https://rustman.org/covers/project-shikhans.webp
---

# Shikhans in 3D

I used to live near these hills. Toratau, Kushtau, Yuraktau and Shakhtau are the remains of a reef from an ancient sea, standing
alone over the Belaya river. I often rode there on a bicycle and sat on top of Toratau or Kushtau, on good days and bad ones. Three of them still stand. Shakhtau was taken apart for its stone.

So I rebuilt all four in 3D, and the lost one stands again.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5em 0;clear:both">
<a href="https://shikhans.rustman.org/en/#fly" data-sda-event="shikhans_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#111;color:#fff;font-weight:600;text-decoration:none">Fly over the hills</a>
<a href="https://shikhans.rustman.org/" data-sda-event="shikhans_ru_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">По-русски</a>
<a href="https://shikhans.rustman.org/en/unreal/" data-sda-event="shikhans_unreal_opened" style="display:inline-block;padding:12px 20px;border-radius:8px;border:1px solid currentColor;font-weight:600;text-decoration:none">The Unreal version</a>
</div>

![Toratau at sunset, a still from the model](/images/projects/shikhans/toratau.jpg)

## What you can do there

- Fly, walk or cycle through 13 by 26 km of the valley. The bicycle follows the real roads and stops on a steep slope.
- Move the sun through a day in the middle of July, from dawn to the first stars.
- Wind the years back. The soda works, the white ponds and the quarry disappear, and Shakhtau grows back.
- Meet eagles, ground squirrels and horses, if you are patient.

It loads 28 MB before the start and the sharper pictures during the flight. A computer is better than a phone.

## Shakhtau, before and after

![Shakhtau about 1949, rebuilt from photographs of the 1950s](/images/projects/shikhans/shakhtau-1949.jpg)

![The same place today](/images/projects/shikhans/shakhtau-today.jpg)

The height, 336 m, is known. The outline is fitted to photographs of the 1950s, and the edges of the quarry in 1975 and 1984 come
from satellite images. The crest, the wood and the benches are my guess, and the page says so. The film goes through it layer by layer:

<video controls preload="none" playsinline poster="/images/projects/shikhans/unreal-work.jpg" style="width:100%;max-width:860px;border-radius:8px;margin:1em 0">
<source src="https://shikhans.rustman.org/film/shakhtau-1-en-720.mp4" type="video/mp4">
</video>

## About 1900

![The valley about 1900: strip fields and a village, Shakhtau on the horizon](/images/projects/shikhans/valley-1900.jpg)

No pictures of the valley from that time turned up. The terrain is that of 1949; the wood, four villages, the strip fields and
the tracks follow descriptions, so this year is the least certain one on the slider.

## How it was made

- **Terrain.** 213 frames of my own drone footage went back to the points they were taken from. The mean height error of Toratau
  fell from 2.02 to **0.36 m**, checked on 46 thousand points kept out of the calculation.
- **Ground.** An open Sentinel-2 picture has pixels of 5.6 m here, which is mush from a low flight. The border of each field is
  stored as a line inside the pixel, with the pure colour of both sides, and the shader draws it sharp.
- **Forest.** Every tree stands where the canopy height map has a crown. Species and grass are invented.
- **Years.** Houses, roads, ponds and the quarry carry dates from satellite images and published sources. Where a date is unknown,
  the thing appears only in 2012.
- **Sound.** The theme is on the kubyz, the Bashkir mouth harp, like in [[project-kubyz-breaker]]. Birds, wind and water are synthesized.
- **Tools.** three.js in the browser, Unreal Engine 5 for the film, SuperDuper Studio for the edit, Claude for most of the code.
