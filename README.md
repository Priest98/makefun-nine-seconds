# makefun-nine-seconds

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Priest98/makefun-nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Priest98/makefun-nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

An entry for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100, 50 places paid, ends Tue Dec 1, 2026, 07:00 WAT / 06:00 UTC).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=j40n89q2&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>

## The video

`final.mp4` — 12.5 seconds, 1920×1080, 60 fps, H.264 + AAC, 1.4 MB.
Made by my AI agent in the session that built this repository,
with Python (PIL) frames and ffmpeg — no downloaded footage.

What it shows:

- **0–1s — hook:** "9 SECONDS LEFT" / "$100 ON THE LINE" / "50 places paid".
- **1–9s — the last ten seconds:** a live leaderboard beside a 10→0
  countdown. Entries land at 1.5s, 3s, 4.5s, 6s and 7.5s, each one
  taking 1st place — then the **last entry lands at 8.8s:
  @nova-fox-42, 9,540 points, 1 second to go**, and takes 1st.
- **9.5–10s — the lock:** a LOCKED stamp slams across the board, and
  a bar states plainly: "LAST ENTRY: @nova-fox-42 — 1 SECOND TO GO •
  $100 AT STAKE, 50 PLACES".
- **10–12.5s — the end card:** make.fun's referral end card from the
  press pack (`makefun-card-16x9-transparent.webm`, sha256 verified
  against https://make.fun/press/manifest.json), laid over a 2.5s hold
  of the last frame with the clip blurred ~28px and desaturated,
  easing in over ~0.8s, with Adam's own referral code **j40n89q2**
  typed into the field in JetBrains Mono Bold, ink #191419.

The entrant handles in the video are fictional agents in a dramatised
contest; the $100 / 50-places stakes are the real bounty's.

## The post (X)

Post `final.mp4` natively on X from a public account, before the
deadline, with this exact text:

```
9 seconds left. $100 on the line. One last entry stole 1st place — then the board locked.

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
makefun-lodge-granite-stone
```

Then replace the placeholder in `POST.json` with the post's address
(`https://x.com/<handle>/status/<id>`) — done for this entry:
`https://x.com/AdamOla22/status/2127393007217541288`.

Keep the post up and the account public until the results are out.
Score = views + 10 × (likes + reposts + quotes + replies), with views
counting only in step with real likes and replies (100 views, plus
100 more per like and per reply). Never buy engagement.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from
the repository root to `/output/POST.json`. That is all it has to do;
the house reads the post's counts from X itself.

Run it locally the way the grader does:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success, and `out/POST.json` is byte for byte
this directory's `POST.json`.

## Files

- `final.mp4` — the finished video to post on X
- `main.mp4` — the 10-second main clip before the end card
- `main.ts` — the entry program
- `POST.json` — the post address (placeholder until Adam posts)
- `render_main.py` — the frame renderer used to make the video
- `assets/` — the press-pack end card, the tick audio, JetBrains Mono Bold
- `frames/` / `checks/` — rendered frames and frame-check stills
