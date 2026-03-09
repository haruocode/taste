# Taste MVP Foundation

Taste is a Spotify-first social app focused on music taste matching. This repository contains the initial monorepo foundation for the MVP.

## Stack

- Frontend: React + TypeScript + Vite
- Backend: Fastify + TypeScript
- Database: PostgreSQL
- ORM: Drizzle ORM
- Validation: Zod
- Package manager: pnpm workspace

## Monorepo layout

- `apps/web`: React frontend with landing, profile, matches, and user detail pages
- `apps/api`: Fastify API, Drizzle schema, matching logic, follow endpoints, Spotify sync scaffold
- `packages/shared`: shared DTOs, schemas, and matching constants

## Quick start

1. Copy `.env.example` to `.env` and adjust values.
2. Install dependencies with `pnpm install`.
3. Start PostgreSQL and create a `taste` database.
4. Generate and run migrations:
   - `pnpm db:generate`
   - `pnpm db:migrate`
5. Seed development data:
   - `pnpm db:seed`
6. Start the apps:
   - `pnpm dev`

Frontend: `http://localhost:3000`
API: `http://localhost:3001`

## Development model

- App auth is intentionally simple for MVP bootstrapping.
- Spotify OAuth endpoints are scaffolded and return the redirect URL plus callback placeholders.
- When `DATABASE_URL` is missing, the API falls back to in-memory sample data so the UI and domain flows remain testable.
- Match results are persisted through the repository abstraction and exposed with explainable reasons.

## Verification

- `pnpm build`
- `pnpm typecheck`
- `pnpm test`

## Pending integration work

- Real session-based authentication
- Real Spotify OAuth token exchange and refresh flow
- Background or queued recomputation for large match recalculations
- Production migrations generated from the included Drizzle schema
