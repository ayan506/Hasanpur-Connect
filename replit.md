# Hasanpur Connect

A production-ready local business directory platform for Hasanpur, India. Find businesses, doctors, restaurants, hotels, and services in Hasanpur with features like premium listings, verified badges, reviews, enquiries, and a full admin panel.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, served at `/api`)
- `pnpm --filter @workspace/hasanpur-connect run dev` — run the frontend (served at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + ShadCN UI + Wouter + Zustand
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — Single source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle ORM table definitions (one file per table)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/hasanpur-connect/src/` — React frontend
  - `pages/` — Page components (Home, Search, Business, Admin, Dashboard, Blog…)
  - `components/` — Reusable UI components
  - `hooks/` — Custom hooks (useAuth, useMetaTags)

## Architecture decisions

- OpenAPI-first: spec gates codegen which gates both frontend hooks and backend Zod validators
- Business status flow: pending → approved/rejected/suspended (admin-controlled)
- Premium/Verified are independent flags toggled by admin; premium auto-expires after 30 days
- JSON columns stored as text in Postgres (socialLinksJson, galleryJson, etc.) for flexible nested data
- Site settings stored as key/value pairs in `site_settings` table with defaults baked into the settings route

## Product

- **Homepage**: Hero search, category grid, featured/premium/verified businesses, "Launching Soon" section, website development CTA, testimonials, dynamic footer
- **Business Listings**: Full profiles with gallery, products (premium), reviews, enquiry form, WhatsApp/call buttons
- **Business Owner Dashboard**: Submit listings, manage products, view analytics and enquiries
- **Admin Panel** (`/admin`): Full CRUD for businesses, categories, reviews, blog, users, settings, web dev leads
- **Blog System**: Admin-managed posts with SEO metadata
- **Analytics**: Platform-wide stats, per-business analytics (views, clicks, enquiries)
- **Site Settings**: Dynamic footer, developer credit, marquee, announcements — all admin-managed

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After any OpenAPI spec change, always run `pnpm --filter @workspace/api-spec run codegen` before using new types
- Run `pnpm --filter @workspace/db run push` after schema changes
- API server must be restarted after route/build changes (it compiles with esbuild)
- Business `gallery`, `services`, `faqs`, `socialLinks`, `businessHours` are stored as JSON strings in the DB

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
