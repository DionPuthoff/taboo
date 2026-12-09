# Outlawed

A fast-paced, mobile-first Wild West party game for two teams: get your posse to say the
*wanted* word without saying any of the *outlawed* words beneath it. Built with Next.js 16, React 19,
TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Two-team local play** — pass the device back and forth, no accounts or setup required
- **20 curated decks, 1,000 cards** — five difficulty tiers (Easy → Expert) across topics like
  animals, food, technology, science, mythology, business, idioms, and wordplay
- **Fully configurable rules** — round length, number of rounds, free skips, and an outlaw penalty
  toggle (0 or −1 points)
- **Deck mixing** — select any combination of decks; cards are merged and shuffled into a single
  draw pile
- **Brass countdown timer** that turns red and pulses in the final seconds
- **Round summaries** and a final **winner screen** with per-team stats and falling stars
- **Secret Gold Rush decks** — tap the end of the flourish on the deck screen to unlock them
- **Installable PWA** with offline support via a service worker
- **Frontier paper UI** — aged paper, engraved landscapes and wanted-poster cards, laid out on a
  390 × 844 sheet that scales to fit any screen
- **LocalStorage persistence** — your settings (teams, rules, deck selection) are remembered
  between sessions

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm run start
```

## Deploying to Vercel

This project is ready to deploy as-is:

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect Next.js — no configuration needed. Click **Deploy**.

Alternatively, with the [Vercel CLI](https://vercel.com/docs/cli):

```bash
npm i -g vercel
vercel
```

## How to Play

1. Open **House Rules** to name both posses and set the round length, number of rounds, free
   skips and the outlaw penalty. Open **Pick Decks** to choose one or more decks.
2. Tap **Play**. On each turn, pass the device to that team's Clue Giver and tap **Ready… Draw!**
   to start the countdown.
3. The Clue Giver describes the **wanted** word on the card **without saying it or any of the five
   outlawed words** beneath it.
   - Tap the green **Got It** when their team guesses correctly (+1 point).
   - Tap the red **Outlawed** if an outlawed word (or the word itself) is said (configurable penalty).
   - Tap the amber **Skip** to skip a card (limited by the free-skip count).
4. When the timer runs out, a round summary appears, then the device passes to the other team.
5. After the configured number of rounds, the winner screen shows final scores and stats.

## Project Structure

```
app/
  layout.tsx          Root layout, fonts, PWA metadata
  page.tsx            Home menu, House Rules and Pick Decks views
  game/page.tsx        Game screen (ready → playing → round end → game end)
  globals.css         Paper and ink utilities
components/
  frontier/           Stage (scaled paper sheet), NotchButton, SquareButton, ink ornaments
  home/               TeamField, NumberSelector, RuleSelector, DeckCard, DeckGrid
  game/               CircularTimer, GameCard, GameButtons, RoundSummary, WinnerScreen, ReadyScreen
hooks/
  useGameEngine.ts    Timer, turn, scoring, and phase-transition logic
lib/
  types.ts            Shared TypeScript types
  decks-meta.ts       Metadata for all 20 decks
  cards/              One JSON file per deck (50 cards each) + merge/shuffle helpers
  storage.ts          LocalStorage/sessionStorage helpers
public/
  art/                Paper sheets and engraved landscape art
  manifest.webmanifest, sw.js, icons/   PWA assets
```

## Card Data Format

Each card follows this schema:

```json
{
  "id": "g1a001",
  "word": "Dog",
  "taboo": ["Bark", "Puppy", "Pet", "Bone", "Leash"],
  "difficulty": 1,
  "deck": "g1a"
}
```

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
