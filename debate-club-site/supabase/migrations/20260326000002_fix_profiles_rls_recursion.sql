-- ============================================================
-- Migration: Fix profiles RLS recursion in hosted projects
-- ============================================================
-- Why this exists:
-- Some environments can end up with legacy policies on public.profiles
-- that reference public.profiles again (directly or via helper functions),
-- which causes: "infinite recursion detected in policy for relation profiles".
--
-- This migration force-resets ALL policies on public.profiles and recreates
-- a minimal non-recursive policy set.

-- Ensure RLS remains enabled.
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Drop every existing policy on public.profiles, regardless of name.
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.profiles', pol.policyname);
  END LOOP;
END;
$$;

-- Recreate safe policies without self-referencing table lookups.
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles
  FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile."
  ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile."
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
