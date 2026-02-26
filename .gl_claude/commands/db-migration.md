---
description: Create and apply a database migration
---

Create a database migration for either the auth or backend service. Follow these steps:

1. Ask the user:
   - Which service? (auth or backend)
   - What schema changes are needed?

2. Update the appropriate schema file in `src/db/schema/`

3. Follow Drizzle ORM best practices:
   - Use proper data types (uuid, varchar, timestamp, etc.)
   - Add indexes for frequently queried fields
   - Use foreign keys for relationships
   - Set default values where appropriate
   - Add NOT NULL constraints where fields are required

4. Generate the migration:
   ```bash
   cd {service}
   npm run db:generate
   ```

5. Review the generated migration file in `drizzle/` directory

6. Apply the migration:
   ```bash
   npm run db:migrate
   ```

7. Verify the changes with Drizzle Studio:
   ```bash
   npm run db:studio
   ```

8. Remind the user to:
   - Commit both schema changes AND generated migration files
   - Update TypeScript types if needed
   - Update seed data if relevant
