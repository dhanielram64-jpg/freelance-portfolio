-- Supabase demo schema (project + tasks with RLS)
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  title text not null,
  done boolean default false,
  created_at timestamptz default now()
);
alter table tasks enable row level security;
create policy "tasks_select_own_project"
  on tasks for select
  using (auth.uid() = (select id from projects where id = tasks.project_id));
create policy "tasks_insert_own_project"
  on tasks for insert
  with check (auth.uid() = (select id from projects where id = tasks.project_id));
