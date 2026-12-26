-- Proposed for the confirmed Shafol project only. Not applied by the build.
-- One insert-only path. Administrator access is outside the public application.
begin;
create table public.meeting_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  request_key text not null unique check (request_key ~ '^[0-9a-f]{64}$'),
  name text not null check (length(trim(name)) between 1 and 80),
  contact text not null check (length(trim(contact)) between 5 and 200),
  business text not null check (length(business) <= 120),
  intent text not null check (intent in ('meeting','question')),
  preferred text not null default '' check (length(preferred)<=100),
  whatsapp boolean not null default false,
  status text not null default 'New' check (status in ('New','Follow up','Meeting confirmed','Closed')),
  schedule text not null default '' check (length(schedule)<=120),
  email_alert text not null default 'pending',
  chat_alert text not null default 'disabled',
  need text not null check (length(need) between 1 and 100),
  message text not null check (length(trim(message)) between 1 and 1500)
);
alter table public.meeting_requests enable row level security;
revoke all on public.meeting_requests from public, anon, authenticated;
grant insert on public.meeting_requests to service_role;
commit;
