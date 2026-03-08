

## Change `payout_processing_hours` to support decimal values

The `certificates` table has `payout_processing_hours` defined as `integer`, which only allows whole numbers. To support values like `0.25` (15 minutes), we need to change the column type to `numeric`.

### What will change

1. **Database migration**: Alter `certificates.payout_processing_hours` from `integer` to `numeric` — this is a non-destructive change; existing whole-number values will be preserved automatically.

2. **No code changes needed**: The Supabase client and existing queries will work with `numeric` the same way they work with `integer`. The TypeScript types will auto-update after the migration.

### Migration SQL

```sql
ALTER TABLE certificates
ALTER COLUMN payout_processing_hours TYPE numeric;
```

Single migration, no data loss, no downtime.

