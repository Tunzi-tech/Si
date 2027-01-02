create table if not exists public.si_chapters (
 id uuid primary key default gen_random_uuid(),
 entry_type text not null default 'chapter' check (entry_type in ('chapter','update')),
 chapter_number integer,
 title text not null,
 subtitle text,
 body text not null default '',
 status text not null default 'draft' check (status in ('draft','published')),
 sort_order integer not null default 100,
 created_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 published_at timestamptz
);
create index if not exists si_chapters_public_order_idx on public.si_chapters(status,sort_order,created_at);
alter table public.si_chapters enable row level security;
drop policy if exists "Anyone can read published Si chapters" on public.si_chapters;
create policy "Anyone can read published Si chapters" on public.si_chapters for select using(status='published');
drop policy if exists "Si admins can read all chapters" on public.si_chapters;
create policy "Si admins can read all chapters" on public.si_chapters for select to authenticated using(public.is_si_admin());
drop policy if exists "Si admins can create chapters" on public.si_chapters;
create policy "Si admins can create chapters" on public.si_chapters for insert to authenticated with check(public.is_si_admin());
drop policy if exists "Si admins can update chapters" on public.si_chapters;
create policy "Si admins can update chapters" on public.si_chapters for update to authenticated using(public.is_si_admin()) with check(public.is_si_admin());
drop policy if exists "Si admins can delete chapters" on public.si_chapters;
create policy "Si admins can delete chapters" on public.si_chapters for delete to authenticated using(public.is_si_admin());
insert into public.si_chapters(entry_type,chapter_number,title,subtitle,body,status,sort_order)
select 'chapter',2,'From curiosity to connection','The second wave begins when a thought finds another person.',
'A subject can be a starting point. A question can open a conversation. A conversation can reveal that someone else is exploring the same idea — or approaching it from a completely different direction.\n\nIn this chapter, Si moves beyond discovering spaces. It begins to make the exchanges inside them easier to find, join, and continue.\n\nThe aim is not to collect people into categories. It is to make meaningful points of connection visible: shared questions, complementary perspectives, and the simple wish to explore something together.',
'draft',2 where not exists(select 1 from public.si_chapters where entry_type='chapter' and chapter_number=2);
insert into public.si_chapters(entry_type,chapter_number,title,subtitle,body,status,sort_order)
select 'chapter',3,'When ideas become action','The third wave carries connection into things we can do together.',
'Some conversations should not end as conversations. They can become a small experiment, a creative challenge, a research question, a local gathering, a project, or an initiative.\n\nThis chapter introduces the next direction for Si: helping people move from interest to participation, and from participation to shared work.\n\nOpportunities can come from people nearby, communities, organisations, or places across the wider online world. What matters is the relationship between what someone is exploring, what they can bring, and what others are trying to make possible.',
'draft',3 where not exists(select 1 from public.si_chapters where entry_type='chapter' and chapter_number=3);
