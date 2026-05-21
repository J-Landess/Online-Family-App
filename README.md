# Family Dispatch

Mobile-first coordination app for a multi-household family: shared calendar and car,
ride requests, shopping, chores, budget, driving practice, **optional** health profiles,
pseudo-anonymous family board (moderation modeled for Supabase RLS).

## Stack

- React 19 + **Vite 6**
- TypeScript + **Tailwind CSS v4** (`@tailwindcss/vite`)
- React Router + Zustand
- **FullCalendar** (slice 2+)
- **Supabase** (Auth, Postgres, Realtime, Storage) — wired in Slice 4+ (`src/lib/supabase.ts`)

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## Env

Copy [.env.example](.env.example) to `.env.local` and paste your Supabase URL + anon key.

When unset, the app runs on **mock data** and skips auth / Realtime guards.

### Supabase

1. Create a Supabase project.
2. Apply SQL in `supabase/migrations/` (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)).
3. Enable Realtime on the `notifications` table (Dashboard → Replication).
4. (Optional) Magic link redirect URL: match your deployed site / `http://localhost:5173`.

## Phase status – 5-slice rollout

Track progress here and in [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md).

| Slice | Topic | Models (compare) |
| ----- | ----- | ------------------ |
| 1 – Foundation | Vite scaffold, types, mock family, shell, settings | Composer 2 + Opus |
| 2 – Transportation | Calendar / car conflicts / rides | Composer 2 + GPT-5.5 Medium |
| 3 – Ops + notifications UI | Shopping, chores, in-app alerts | Composer 2 + GPT-5.5 Medium |
| 4 – Supabase | migrations, RLS, auth, realtime | Composer 2 + Opus |
| 5 – Health + extensions | health, caregiver, driving, budget, board, free stuff | Composer 2 + Opus |

| Slice | Status | Winner notes |
| ----- | ------ | ---------- |
| 1 | ✅ integrated scaffold | Composer baseline in repo |
| 2 | ✅ | |
| 3 | ✅ | |
| 4 | ✅ migrations included | Hook full data sync later |
| 5 | ✅ | Privacy / RLS must be tightened prod |

This repo shipped the **combined integration** baseline; use branch pairs from `GIT_WORKFLOW` when running model comparisons.

## Docs

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md)

## Households / roles

See **Architecture** doc. Roles live in JWT **`app_metadata`**, never `user_metadata`.
