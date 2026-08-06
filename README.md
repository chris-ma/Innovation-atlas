# Innovation Atlas

A startup-validation dashboard, built from the Figma design at
`figma.com/file/vE7pbOoAofh4ejSi3iDvH4`. Studios move through a
Discover → Validate → Launch → Scale gate-review journey, each stage
tracking gate criteria, demand evidence, and notes. An AI Companion
panel is available throughout to help think through the current stage.

## Stack

- **React 19 + TypeScript + Vite + Tailwind CSS** — UI
- **react-router-dom** — every sidebar link is a real route
- **Appwrite** — database + auth (optional — see below)
- **Claude (Anthropic API)**, proxied through a Vercel serverless function — the Companion chat (optional — see below)

### Runs with zero configuration

The app works out of the box with no environment variables set:

- All studio, stage, and library content falls back to the mock fixtures in
  `src/data/mockStudios.ts` and `src/data/mockLibrary.ts`, and a banner
  reading "Showing mock data — Appwrite isn't connected in this build"
  appears so it's obvious.
- `/login` and `/signup` render but show an inline notice that auth isn't
  connected yet, instead of erroring.
- The Companion panel and `/companion` page show a "not configured" notice
  instead of a chat, since there's no Claude API key.

## Getting started

```sh
npm install
npm run dev
```

## Connecting real data (optional)

### Appwrite (database + auth)

1. Follow [`docs/APPWRITE_SETUP.md`](docs/APPWRITE_SETUP.md) to create a
   project, database, and collections, and to get a project ID + server API key.
2. `cp .env.example .env.local` and fill in the `VITE_APPWRITE_*` values.
3. `npm run seed` to load the mock fixtures into your new Appwrite project.

### Claude (Companion chat)

1. Get an API key from the [Anthropic Console](https://console.anthropic.com).
2. Set `ANTHROPIC_API_KEY` (server-side only — **do not** prefix it with
   `VITE_`, or it will be bundled into the client). Locally, `vercel dev`
   is required to run the `/api/chat` function; plain `vite dev` does not
   execute it, so the Companion will show its "not configured" state
   under `npm run dev` even with a key set in `.env.local`.
3. In Vercel, add `ANTHROPIC_API_KEY` as a project environment variable
   (Production + Preview).

## Project structure

```
api/            Vercel serverless functions (Claude proxy)
scripts/        Appwrite seed script
docs/           Appwrite setup guide
src/
  router.tsx    route table
  layouts/      AppLayout (sidebar + top bar + companion drawer + outlet)
  pages/        one component per route
  components/
    ui/         design-system primitives (Button, Tag, NavItem, GateCard, ...)
    layout/     Sidebar, TopBar, CompanionPanel, UserChip, MockDataBanner
    stage/      Discover/Validate/Launch/Scale stage sections (prop-driven)
    library/    card/grid components for Methods, Templates, Case Studies, ...
    studio/     StudioCard (Desk page)
    auth/       ProtectedRoute, AuthLayout
    companion/  chat thread, composer, message bubble
  contexts/     AuthContext, CompanionContext
  hooks/        useCurrentStudio, useCompanionChat, ...
  lib/          appwrite.ts, claude.ts
  data/         mock studio + library content (also the Appwrite seed source)
  types/        shared domain types
  assets/       hand-built icon components
```

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run oxlint |
| `npm run preview` | Preview the production build locally |
| `npm run seed` | Load mock data into a configured Appwrite project |

## Deploying

The app deploys to Vercel with zero extra config beyond environment
variables — `vercel.json` handles the SPA rewrite so deep links (e.g.
`/studio/fish-planner/validate`) work on refresh, and `/api/chat` deploys
automatically as a serverless function. See the env var notes above and in
`docs/APPWRITE_SETUP.md` for what to set in the Vercel project settings.
