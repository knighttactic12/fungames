# Rare Answer Games

Two small Krillion/Boreen-style trivia games. Name something; any correct answer counts, and rarer answers score more.

- **Zebra** (`zebra/`): medical (anatomy, physiology, biochemistry, micro/pharm/path).
- **冷門王 Lang Mun Wong** (`lengmun/`): Hong Kong. Accepts Chinese (traditional or simplified) and English.

Plain HTML/CSS/JS. No build step, no server, no accounts. Works on GitHub Pages, and also by double-clicking `index.html`.

## Put it on GitHub Pages

1. Create a new **public** repository on GitHub, e.g. `fungames`. (GitHub Pages is free for public repos.)
2. Upload everything in this folder (keep the folder structure): on the repo page, choose **Add file → Upload files**, drag the files and folders in, then **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, and save.
4. After a minute or two your site is live at `https://<your-username>.github.io/fungames/`.

To update later, upload the changed files again (or use `git push`).

## Modes

- **Today's run**: the same 7 prompts for everyone today (one per category), picked from the date, so no server is needed.
- **Random run**: 7 prompts from the topics you choose.
- **Blitz**: one prompt, 60 seconds, name as many as you can.
- **Party (one phone)**: pass the phone around like a hot potato. The fuse is hidden; don't be holding it when it pops.
- **Party (online)**: everyone on their own phone. In Party, tap **Host a room**, then share the 4-letter code or invite link; friends tap **Join a room**. The host's phone runs the game, so the host should keep the page open. Online play uses the free [PeerJS](https://peerjs.com) service to connect phones, and only works once the site is online (GitHub Pages), not from a double-clicked file. A few strict networks (some school or hospital Wi-Fi) block it; mobile data usually works.

## Add or fix answers

Each game's answers live in its `data.js`. Each prompt looks like this:

```js
{
  id: "bones-upper",
  cat: "bones",
  q: "Name a bone of the upper limb",
  gem: "Pisiform",
  t1: "Humerus; Radius; Ulna; Clavicle|collarbone; Scapula|shoulder blade",
  t2: "...", t3: "...", t4: "..."
}
```

- `t1` = most common answers (fewest points) → `t4` = deep cuts (most points). `gem` is the one hand-picked top answer.
- Rough balance per prompt: t1 about 5% (1–5 answers at most), t2 about 15%, t3 about 35%, t4 about 45%, so each level has more answers than the one below. Only the handful everyone says first are worth 10.
- `;` separates answers. `|` separates other accepted names for the same answer; the first name is the one shown.
- Players' "That should count" suggestions can be copied from the results screen and sent to you, so you can add them here.

## Scoring

| Tier | Zebra | 冷門王 | Points |
|---|---|---|---|
| t1 | Horse | 大路 Mainstream (麻雀) | 10 |
| t2 | Textbook | 識少少 Know-a-bit (獼猴) | 30 |
| t3 | Rare | 冷門 Niche (野豬) | 60 |
| t4 | Zebra | 超冷門 Ultra-niche (穿山甲) | 85 |
| gem | Unicorn | 神級 Legendary (中華白海豚) | 100 |

Typos (English only; Chinese must match exactly, though simplified Chinese works):
- Forgiven by length: 0 typos for 4 letters or fewer, 1 for 5–7, 2 for 8–11, 3 for 12+.
- Spelling by ear also counts: double letters, ph/f, ae/oe/e, y/i and a silent first p (psoas → "soas") are treated as the same.
- Your guess must start with the same letter or sound, and if two answers are equally close, nothing is accepted ("be more specific").
- In Solo and Blitz, a bigger typo or a rare answer shows "Did you mean …?"; one tap accepts it. Party accepts straight away and shows what it counted.

## Notes

- Anyone can open `data.js` and read the answers. That's fine among friends. Plans for hiding answers and for online play on separate phones are in the project notes.
- Inspired by [krillion.io](https://krillion.io) and [boreen.ie](https://boreen.ie). Not affiliated with either.
