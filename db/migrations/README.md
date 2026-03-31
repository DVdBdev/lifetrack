# Database Migrations

SQL migration files for the LifeTrack Supabase project.  
Files are numbered sequentially and must be applied in order.

## Applying migrations

### Via Supabase CLI (recommended)

```bash
supabase db push
```

### Manually via the Supabase SQL Editor

1. Open your Supabase project dashboard.
2. Navigate to **SQL Editor**.
3. Run each file in numerical order:
   - `0001_create_users_table.sql`
   - `0002_create_categories_table.sql`

## Creating a new migration

Add a new file following the naming convention:

```
NNNN_description_of_change.sql
```

where `NNNN` is the next sequential number (zero-padded to 4 digits).
