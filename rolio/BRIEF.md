# Rolio — Design & Build Brief

## Concept

A **minimal headless CMS** for your portfolio. Edit projects, bio, social links, and site settings through a clean admin panel — serve the data via a REST API or export as JSON. That's it.

---

## Core Philosophy

- **Small enough to build in a weekend**
- **Replaces your `config.js`** — same data, now editable through a UI
- **No plugins, no user roles, no version history** — single user, simple CRUD
- **Vercel-first** — deploy as a Next.js app, zero ops

---

## MVP Scope

### What it does

**Content Types** (fixed, not custom):
- **Projects** — title, description, image, long description, tech stack, demo URL, repo URL, gallery images
- **Blog Posts** — title, slug, excerpt, content, cover image, published date, tags
- **Pages** — simple text pages (About, Contact, etc.)
- **Site Settings** — name, title, tagline, bio, avatar, social links, accent color, contact email, footer text

**Features** (per content type):
- List view — sortable, filterable
- Create / Edit form
- Draft / Publish toggle
- Delete

**Media Upload:**
- Upload images (avatar, project images, gallery)
- Simple file list with copy-URL button
- Stored in Vercel Blob or S3-compatible

**API:**
- `GET /api/config` — returns full site config as JSON (replaces `config.js`)
- `GET /api/projects` — projects list
- `GET /api/projects/:id` — single project detail
- `GET /api/posts` — blog posts list (paginated, with tags filter)
- `GET /api/posts/:slug` — single blog post
- `GET /api/posts/tags` — all used tags
- `GET /api/media` — uploaded images

**Auth:**
- Single admin user via Auth.js (email magic link or GitHub OAuth)
- No permissions system

### What it does NOT do (cut from v1)
- ❌ Custom content types / schema builder
- ❌ Rich text editor (plain textarea is fine)
- ❌ Webhooks / build triggers
- ❌ Static export / Git sync
- ❌ Team collaboration
- ❌ Content scheduling
- ❌ Form builder
- ❌ Navigation builder
- ❌ Version history
- ❌ Unsplash integration
- ❌ Asset transformations

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | Vercel-native, API routes built-in |
| Database | SQLite via Turso | Simple, free, zero-ops |
| ORM | Prisma | Type-safe, easy migrations |
| Auth | Auth.js with GitHub OAuth | One-click login |
| UI | Tailwind CSS + shadcn/ui | Fast, clean, accessible |
| Media | Vercel Blob Storage | Direct upload to CDN, 5GB free |
| Forms | react-hook-form + zod | Validation + type safety |
| State | React Query + useState | Minimal, no global store needed |

---

## Design Direction

**Vibe:** Clean, minimal, functional. Not a dashboard.

- **Layout:** Narrow left sidebar (content type links), main area for lists/forms
- **Typography:** `Inter` — same system font stack as your portfolio
- **Color:** Light/dark mode with accent color picker
- **Screens:** Login → Content List → Edit Form
- **No analytics, no widgets, no charts** — just the data you need

### Screens

1. **Login** — GitHub OAuth button. Clean, centered card.
2. **Dashboard / Content List** — Recent items, quick counts. Simple table rows for Projects, Posts, Pages.
3. **Edit Form** — Field-by-field form with save/publish. Image upload inline. Same pattern for projects, blog posts, and pages.
4. **Settings** — Site name, bio, social links, accent color, avatar upload.
5. **Media** — Simple grid of uploaded images with copy-link.

---

## Architecture

```
┌──────────────────────────────────────┐
│          Next.js on Vercel           │
│                                      │
│  /admin/*  ─── Admin SPA            │
│  /api/*    ─── REST API             │
│  /auth/*   ─── Auth.js routes       │
│                                      │
│  ┌──────────┐  ┌──────────────────┐ │
│  │  Prisma  │  │  Vercel Blob    │ │
│  │ (SQLite  │  │  (images)       │ │
│  │  / PG)   │  └──────────────────┘ │
│  └──────────┘                       │
└──────────────────────────────────────┘
         │
         ▼
  Portfolio frontend
  (fetches /api/config)
```

---

## Build Plan (3 phases)

### Phase 1 — Foundation
- Next.js project setup with Tailwind + shadcn/ui
- Prisma schema + seed data
- Auth.js setup (GitHub OAuth)
- API routes (`/api/config`, `/api/projects`)

### Phase 2 — Admin UI
- Login page
- Content list views (Projects, Pages)
- Edit/create forms with validation
- Settings page
- Media upload page

### Phase 3 — Polish
- Dark mode toggle
- Empty states, loading skeletons, error boundaries
- Deploy to Vercel
- Wire up portfolio to consume `/api/config`

---

## Confirmed Decisions

| Question | Choice |
|----------|--------|
| Portfolio location | Same app — `/` portfolio, `/admin` CMS |
| Auth | GitHub OAuth |
| Database | SQLite via Turso |
| Blog | ✅ Added as content type |

## Ready to Build

Brief is locked. Next step: I'll draft the Prisma schema and scaffold the Next.js app using the multi-agent pipeline. Want me to start building?
