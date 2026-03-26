-- ============================================================
-- Migration: Admin Profile Trigger & Helpers
-- ============================================================

-- 1. Function: auto-insert a skeleton profile row on auth sign-up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, student_id, email, role, status)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'student_id', 'PENDING-' || substr(NEW.id::text, 1, 8)),
    NEW.email,
    'member',
    'pending'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- 2. Trigger: fire after every new auth.users insert
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 3. Helper view: pending applications for admin overview
CREATE OR REPLACE VIEW public.pending_applications AS
  SELECT id, full_name, student_id, email, faculty, year_of_study, created_at
  FROM public.profiles
  WHERE status = 'pending';

-- 4. Promote a user to admin by email
--    Run from SQL Editor: SELECT promote_to_admin('email@example.com');
CREATE OR REPLACE FUNCTION public.promote_to_admin(target_email TEXT)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE updated_count INT;
BEGIN
  UPDATE public.profiles SET role = 'admin', status = 'active', updated_at = NOW() WHERE email = target_email;
  GET DIAGNOSTICS updated_count = ROW_COUNT;
  IF updated_count = 0 THEN RETURN 'No profile found for ' || target_email; END IF;
  RETURN 'Promoted ' || target_email || ' to admin.';
END;
$$;

-- 5. Approve a member by UUID
CREATE OR REPLACE FUNCTION public.approve_member(target_id UUID)
RETURNS TEXT LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.profiles SET status = 'active', updated_at = NOW() WHERE id = target_id;
  RETURN 'Member approved.';
END;
$$;
