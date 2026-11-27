-- LOCJOB V1: run this script in Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text not null default 'Entreprise non précisée',
  city text not null default 'Maroc',
  category text not null default 'Autre',
  contract_type text not null default 'Non précisé',
  description text not null default '',
  apply_url text not null,
  source_name text not null,
  source_url text,
  published_at timestamptz not null default now(),
  deadline date,
  featured boolean not null default false,
  status text not null default 'published' check (status in ('draft','published','expired','archived')),
  dedupe_key text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists jobs_status_published_idx on public.jobs(status, published_at desc);
create index if not exists jobs_city_idx on public.jobs(city);
create index if not exists jobs_category_idx on public.jobs(category);
create index if not exists jobs_deadline_idx on public.jobs(deadline);

-- The public website reads through the server using the service role key.
-- Do not expose SUPABASE_SERVICE_ROLE_KEY in browser code.
alter table public.jobs enable row level security;

-- Optional: expire jobs whose deadline has passed.
create or replace function public.expire_locjob_jobs()
returns integer
language plpgsql
security definer
as $$
declare affected integer;
begin
  update public.jobs
  set status = 'expired', updated_at = now()
  where status = 'published' and deadline is not null and deadline < current_date;
  get diagnostics affected = row_count;
  return affected;
end;
$$;
