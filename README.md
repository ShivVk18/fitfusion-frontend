# FitFusion

Free AI fitness coach for hostel, PG and flat life in India. Log your mess plate, find the cheapest protein to add, follow a split that fits your gym and get your reps counted out loud.

Built with Next.js 16 (App Router), TypeScript, Tailwind v4, Prisma with Postgres, Gemini and Kokoro.

## Run it

```bash
npm install
cp .env.example .env   # then fill it in
npx prisma db push
npm run dev
```

| Variable | What it does |
| --- | --- |
| `DATABASE_URL` | Postgres connection string |
| `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET` | Login tokens. Use long random values |
| `ACCESS_TOKEN_EXPIRY`, `REFRESH_TOKEN_EXPIRY` | How long logins last |
| `GEMINI_API_KEY` | Coach, meal plans and AI workouts |
| `GEMINI_MODEL` | Optional. Defaults to `gemini-3.5-flash-lite` |
| `NEXT_PUBLIC_APP_URL` | Your live URL. Needed at build time for share images and the sitemap |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional. Shows a Contact link in the footer |
| `NEXT_PUBLIC_FEATURE_MENU_SCAN` | Keep `false`. Menu scan is not built yet |

## Check it

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Where things are

- `src/data`: mess dishes and protein prices. Values are estimates, so correct them here.
- `src/lib`: meals, recovery, plateau, splits and timer rules, with tests in `lib.test.ts`.
- `src/lib/voice`: the on-device voice. It runs Kokoro in a web worker and falls back to the browser's own voice.
- `src/app/globals.css`: the Soft Air design tokens for both themes. Tailwind v4 has no `tailwind.config`; the `@theme` block here replaces it.
- `public/sw.js`: offline support. It only runs in production builds.
