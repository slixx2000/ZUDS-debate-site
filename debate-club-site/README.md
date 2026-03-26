# ZUDS Debate Club Site

Admin and public web platform for ZCAS University Debate Society (ZUDS), built with React, TypeScript, Vite, and Supabase.

## Prerequisites

- Node.js 20+
- npm 10+
- A Supabase project

## Environment Variables

Create a `.env` file inside this folder (`debate-club-site/.env`) with:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

The app reads these values in [src/lib/supabase.ts](src/lib/supabase.ts).

## Install Dependencies

```bash
npm install
```

## Run in Development

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Database Setup (Supabase)

Apply SQL migrations in [supabase/migrations](supabase/migrations) to your Supabase project.

Important migration files:

- [20260326000000_zuds_schema.sql](supabase/migrations/20260326000000_zuds_schema.sql)
- [20260326000001_admin_trigger_and_helpers.sql](supabase/migrations/20260326000001_admin_trigger_and_helpers.sql)
- [20260326000002_fix_profiles_rls_recursion.sql](supabase/migrations/20260326000002_fix_profiles_rls_recursion.sql)

If you saw `42P17 infinite recursion detected in policy for relation "profiles"`, run the SQL from [20260326000002_fix_profiles_rls_recursion.sql](supabase/migrations/20260326000002_fix_profiles_rls_recursion.sql) in the Supabase SQL Editor.

## Admin Access Notes

- Admin/executive users can access `/admin`.
- Membership status should be `active` (or `approved` if your data uses that value).
