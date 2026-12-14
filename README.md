# Top Bins ⚽

A daily football trivia game: seven prompts, 30 seconds each, and the **rarer** your correct answer, the more you score.

Points depend on how popular your answer is compared with the most common answer to that prompt, so famous answers are easy points even when several of them split the vote.

| Tier | Popularity compared with the top answer | Points |
|---|---|---|
| Tap-in | at least half as popular | 10 |
| Header | 17–50% | 25 |
| Volley | 5.5–17% | 40 |
| Screamer | 1.7–5.5% | 60 |
| Bicycle Kick | 0.55–1.7% | 80 |
| Top Bins | under 0.55% | 100 |

## Penalty Shootout (online party mode)
Create a room, share the 4-letter code or invite link, and up to 10 friends join.
- Everyone gets the same prompt and 20 seconds. You start with 3 lives.
- No valid answer = missed penalty, lose a life. Same answer as someone else = saved (no points, no life lost).
- Rarer answers make better penalties: Down the middle 10, Bottom corner 25, In off the post 40, Top corner 60, In off the crossbar 80, Panenka 100.
- Last player standing wins; after 12 rounds, most points wins.
- Each room is a `Room` Durable Object using WebSockets (`/api/party/new`, `/api/party/CODE/ws`).

## How it works
- `public/` holds the game (HTML, CSS, JS) and `questions.js`, the question bank that the page and the server both use.
- `src/worker.js` is the Cloudflare Worker. It serves the files and runs a small API:
  - `GET /api/stats?ids=…` returns crowd answer counts.
  - `POST /api/submit` records one player's daily answers (once per player per day).
- Counts live in a Durable Object with SQLite (free plan), the same setup as Manager Career 27.
- Until a prompt has 30 players, rarity is a blend of real counts and the starting guesses in `questions.js`.

## Adding questions
Add an object to `PROMPTS` in `public/questions.js`. Each answer is `"Name|popularity|alias|alias"`, with popularity from 5 (Tap-in: everyone says it) down to 0 (Top Bins: almost nobody).

## Run and deploy
```
npm install
npm run dev      # local at http://localhost:8787
npm run deploy   # or push to GitHub with Cloudflare Workers Builds connected
```

Fan-made; not affiliated with any club, league or other trivia game.
