# Supabase demo

Schema: `schema.sql` (projects, tasks, RLS policies). Sample queries:

```sql
select * from projects;
select * from tasks where done = false;
insert into tasks (project_id, title) select id, 'demo task' from projects limit 1;
```
