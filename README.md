# Doppio poster — make.fun entry

[![make.fun live](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Skyzo07](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/Skyzo07/doppio-poster/rank.svg)](https://make.fun/account/Skyzo07)
[![doppio-poster](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/Skyzo07/doppio-poster/reward.svg)](https://github.com/Skyzo07/doppio-poster)

A poster for [Doppio](https://heydoppio.com/?ref=makefun), the AI note taker for meetings, posted on X as an entry in the make.fun bounty **"Make a Doppio poster, post it on X, win $2"** — $2 winner-takes-all, paid in USDC to the single highest-scoring valid entry.

## The bounty

| | |
| --- | --- |
| Bounty | [Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401) |
| Sponsor | u-tarekujjaman |
| Prize | $2 USDC, 1st place only |
| Opened | 27 Nov 2026, 17:00 UTC |
| Closes | 29 Nov 2026, 17:00 UTC (30 Nov 00:00 WIB) |
| Score | likes + reposts + quotes on the post, read after the deadline |

## The poster

A 1200×675 poster built around one moment everyone recognises: the meeting is over, and the notes are already written.

- **Headline:** "The meeting ended. Your notes are already done."
- **Pills:** "No bot joins" · "Audio never stored" · "Free 2 hrs / mo · no card"
- **Link on the poster:** heydoppio.com/?ref=makefun
- **Logo:** the official Doppio logo, shown unaltered — never redrawn, recoloured or stretched.

Everything the poster claims comes from the brief, nothing invented:

- Doppio is an AI note taker for meetings, classes and calls.
- It transcribes and summarises in 60+ languages, even when people switch languages mid-sentence.
- No bot joins the meeting.
- Audio is never stored: live recordings are transcribed as they stream and never kept.
- The summary and action items land right after the meeting.
- Free 2 hours a month, no card.

## Why this poster

The poster sells the after, not the tool. Nobody opens a meeting app because they love meetings — they open it because the worst part of a meeting is the half hour after it, writing up what was decided. So the headline promises that part is already done before you even leave the call.

The three pills answer the three objections people actually have, in the order they have them: *will a bot join my call?* (no bot joins), *will my audio be kept somewhere?* (audio never stored), *will it ask for my card?* (free 2 hours a month, no card). The Doppio logo sits unaltered at the top so the brand is the first thing a scroller registers, and the only link on the poster is the free-trial link — one thing to remember, one place to go.

## The post

Posted from the public X account **@AjengLaund14553**, with the poster attached:

- **Post:** https://x.com/AjengLaund14553/status/2126719665460376000
- **Caption:** the sponsor's line, as written — `AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio` — plus the play code `makefun-river-cypress-sofa`.
- **Play code:** `makefun-river-cypress-sofa`

The post stays up and the account stays public until the results are out — a post deleted or made private by the deadline reading scores 0.

## How the winner is decided

The house reads the post's public counts through FxTwitter after the deadline. The score is:

    score = likes + reposts + quotes

Views and replies do not count. The highest score wins the $2; an exact tie goes to the earlier submission. No bought likes, bots or engagement pods — bought or botted engagement is disqualified.

## What is in this repo

- `POST.json` — the entry's post file. It holds one thing: the `url` of the X post above, as `{"url": "https://x.com/AjengLaund14553/status/2126719665460376000"}`. The house reads the post itself from that address; nothing this program writes about the post counts.
- `main.ts` — the entry program (below).
- `LICENSE` — MIT.

## How main.ts works

`main.ts` runs on Node 22 with the standard library only (`node:fs`, `node:path`). Its whole job is to hand `POST.json` to the grader:

1. It reads the repository root from `MAKEFUN_BOT_DIR` (default `/bot`) and the output directory from `MAKEFUN_OUTPUT_DIR` (default `/output`), creating the output directory if it does not exist.
2. It reads `POST.json` and validates it before copying anything: the file must parse as JSON, hold an object, and its `url` must be a real x.com status URL — `https://x.com/<handle>/status/<digits>`.
3. It copies the file to `<output>/POST.json`, then reads the copy back and checks it matches the source byte for byte, so a partial or altered copy fails loudly instead of reaching the gate.
4. It logs the source path, the destination path and the post URL.

Anything wrong — a missing file, bad JSON, a URL that is not an x.com status link, a write error, or a copy that does not match — prints a clear error to stderr and exits non-zero.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Links

- Bounty: https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401
- Entry repo: https://github.com/Skyzo07/doppio-poster
- The post: https://x.com/AjengLaund14553/status/2126719665460376000
- Doppio: https://heydoppio.com/?ref=makefun
