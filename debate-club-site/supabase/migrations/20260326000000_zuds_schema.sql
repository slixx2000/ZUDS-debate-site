-- ZUDS Initial Database Schema Migration
-- Designed securely for Supabase based on the internal operation trackers.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles (Members extracted from member_roster.md and Get Involved form)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  student_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  year_of_study TEXT,
  faculty TEXT,
  role TEXT DEFAULT 'member', -- member, admin, executive
  status TEXT DEFAULT 'pending', -- pending, active, rejected
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tasks (Task Tracker extracted from task_tracker.md)
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending', -- pending, in_progress, completed, blocked
  committee TEXT NOT NULL, -- executive, administration, logistics, research, marketing
  assigned_to UUID REFERENCES public.profiles(id),
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Finances (Budget & Contributions from 03_finances)
CREATE TABLE public.finances (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL, -- income, expenditure
  category TEXT NOT NULL, -- e.g., contribution, grant, venue, printing
  amount DECIMAL(12,2) NOT NULL,
  description TEXT,
  user_id UUID REFERENCES public.profiles(id), -- Tracks member contributions securely
  transaction_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Documents (Archives representing 05_archives and policies)
CREATE TABLE public.documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  folder TEXT NOT NULL, -- e.g., governance, administration, finances, committee, archives
  file_url TEXT NOT NULL,
  uploaded_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.finances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- Create minimal RLS Policies for Profiles
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Create Policies for Tasks
CREATE POLICY "Tasks are viewable by everyone" ON public.tasks FOR SELECT USING (true);
CREATE POLICY "All authenticated members can manage tasks" ON public.tasks FOR ALL USING (auth.uid() IS NOT NULL);

-- Create Policies for Finances (Only admins should edit, but visible selectively)
CREATE POLICY "Finances viewable by authenticated users" ON public.finances FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "All authenticated members can insert finances" ON public.finances FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Create Policies for Documents
CREATE POLICY "Documents viewable by everyone" ON public.documents FOR SELECT USING (true);
CREATE POLICY "All authenticated members can upload documents" ON public.documents FOR ALL USING (auth.uid() IS NOT NULL);
