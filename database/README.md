# Ringlya database

Ringlya uses a standalone PostgreSQL database. Supabase is not required.

1. Create a PostgreSQL database named `ringlya`.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
3. Apply the schema:

   ```bash
   npm run db:schema
   ```

   *(Alternatively using psql: `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f database/schema.sql`)*

The Better Auth tables and product tables live in the same database. The SQL is safe to rerun because tables, additive alterations, and indexes are idempotent. For an existing deployment, apply numbered migrations under `database/migrations/` in order; `001_twilio_inventory.sql` adds atomic Twilio-number reservations
