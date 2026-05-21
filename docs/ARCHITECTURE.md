# Architecture – Family Dispatch

## Families & households

| Id          | Display   | Vehicle            |
| ----------- | --------- | ------------------ |
| `the_house` | The House | Shared legal car ✓ |
| `the_apt`   | The Apt   | No car ✗           |

## Seed roster (mock / demo)

| Name   | Age | Household | Typical role preset |
| ------ | --- | --------- | ------------------- |
| Cully  | 82  | House     | elder               |
| Jason  | 80  | House     | elder               |
| Justin | 42  | House     | admin & driver      |
| Laura  | 48  | Apt       | caregiver           |
| Regan  | 15  | Apt       | teen learner        |

## Roles

JWT **`app_metadata`**: `admin` · `caregiver` · `member` · `teen` · `elder`.

**Never authorize with `user_metadata`** inside RLS—it is client-editable in Supabase.

## Data tiers

1. Transportation — calendar events, ride requests, vehicles.
2. Ops — shopping items, chores, notifications.
3. Extensions — expenses, driving lessons, free items, pseudo-anonymous board, health\* tables.

## Shared types

`src/types/index.ts` is the single source for TypeScript shapes. SQL migrations deliberately mirror concepts (IDs may migrate from mock strings → UUID later).

## RLS stance

Shipped migrations are **explicitly permissive for prototypes**. Tighten with `household_members` scopes, caregiver visibility, anonymous author masking, health audit triggers, and selective Realtime publications before production.

## Realtime / notifications

- Client `RealtimeBridge` listens for INSERTs into `notifications`.
- Recommended: Postgres trigger fan-out inserting notification rows instead of widening table policies.

## Storage buckets (planned)

- `handbooks` — Nevada DMV PDF (slice 5)
- Optional `receipts` — attachments for expenses later
