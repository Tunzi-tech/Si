create table if not exists public.si_subjects (
 id uuid primary key default gen_random_uuid(),
 title text not null check (char_length(title) between 3 and 90),
 description text not null check (char_length(description) between 10 and 500),
 category text not null default 'General',
 creator_name text not null default 'Si member',
 created_by uuid not null references auth.users(id) on delete cascade,
 status text not null default 'published' check (status in ('draft','published','archived')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists si_subjects_public_order_idx on public.si_subjects(status,created_at desc);
alter table public.si_subjects enable row level security;
drop policy if exists "Approved members can read published subjects" on public.si_subjects;
create policy "Approved members can read published subjects" on public.si_subjects for select to authenticated using (status='published' and public.is_si_approved());
drop policy if exists "Approved members can create subjects" on public.si_subjects;
create policy "Approved members can create subjects" on public.si_subjects for insert to authenticated with check (public.is_si_approved() and created_by=auth.uid());
drop policy if exists "Creators can update their subjects" on public.si_subjects;
create policy "Creators can update their subjects" on public.si_subjects for update to authenticated using (created_by=auth.uid() and public.is_si_approved()) with check (created_by=auth.uid() and public.is_si_approved());
drop policy if exists "Creators can delete their subjects" on public.si_subjects;
create policy "Creators can delete their subjects" on public.si_subjects for delete to authenticated using (created_by=auth.uid() and public.is_si_approved());

create table if not exists public.si_subject_memberships (
 id uuid primary key default gen_random_uuid(),
 subject_id uuid not null references public.si_subjects(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 status text not null check (status in ('saved','joined')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(subject_id,user_id)
);
create index if not exists si_subject_memberships_user_idx on public.si_subject_memberships(user_id,status);
alter table public.si_subject_memberships enable row level security;
drop policy if exists "Members can read their subject memberships" on public.si_subject_memberships;
create policy "Members can read their subject memberships" on public.si_subject_memberships for select to authenticated using (user_id=auth.uid() and public.is_si_approved());
drop policy if exists "Members can create their subject memberships" on public.si_subject_memberships;
create policy "Members can create their subject memberships" on public.si_subject_memberships for insert to authenticated with check (user_id=auth.uid() and public.is_si_approved() and exists(select 1 from public.si_subjects s where s.id=subject_id and s.status='published'));
drop policy if exists "Members can update their subject memberships" on public.si_subject_memberships;
create policy "Members can update their subject memberships" on public.si_subject_memberships for update to authenticated using (user_id=auth.uid() and public.is_si_approved()) with check (user_id=auth.uid() and public.is_si_approved());
drop policy if exists "Members can remove their subject memberships" on public.si_subject_memberships;
create policy "Members can remove their subject memberships" on public.si_subject_memberships for delete to authenticated using (user_id=auth.uid() and public.is_si_approved());
