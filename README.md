# Doppio poster — make.fun entry

[![make.fun](https://img.shields.io/badge/make.fun-live-blue)](https://make.fun/c/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Skyzo07](https://img.shields.io/badge/account-Skyzo07-green)](https://make.fun/c/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Doppio](https://img.shields.io/badge/Doppio-AI%20note%20taker-orange)](https://make.fun/c/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

Entry for the make.fun bounty **"Make a Doppio poster, post it on X, win $2"**
(u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

The poster (1200×675) was made in this session: AI-generated illustration plus a
code-composed layout carrying the official Doppio logo, rendered unaltered from the
brief's SVG (Outfit 700, #3B2C56 / #F0664A / #F4A47E), and only the facts the brief
allows — 60+ languages, no bot joins, audio never stored, summary + action items
right after the meeting, free 2 hours a month, no card.

The post goes up on X from @AjengLaund14553 with the poster attached and the caption
from the post package (required text verbatim + play code `makefun-river-cypress-sofa`).
Score = likes + reposts + quotes; highest wins the $2 USDC.

## The post file

`POST.json` holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository
root to `/output/POST.json`, where the gate reads it. That is all it has to do.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.
