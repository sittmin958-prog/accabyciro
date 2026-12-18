# ACCA Foundation & LCCI Level 1 & 2 — Bilingual Study Hub

Next.js 14 (App Router) + TypeScript + Tailwind CSS study website with:
- Server-side Admin Login (`.env.local` based — no hardcoded passwords, no demo mode)
- Admin Panel for generating student passwords
- GitHub-friendly chapter-by-chapter publishing (`src/data/chapters/`)

## Local Setup
1. `npm install`
2. Copy `.env.local.example` to `.env.local` and set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `AUTH_SECRET`.
3. `npm run dev`
4. Open `http://localhost:3000/login`

## Adding Chapter 3, 4, 5...
1. Create `src/data/chapters/chapter-3.ts` following the `Chapter` type in `src/data/chapters/types.ts`.
2. Import and add it to `chapters` array in `src/data/chapters/index.ts`.
3. Push to GitHub — Vercel will automatically rebuild and publish the new chapter.
