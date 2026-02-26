project_name={project_name}

/**
 * Drizzle Schema Template for {project_name} Backend/Auth Services
 *
 * Use this template for creating database tables.
 * Follow best practices:
 * - Use UUID for primary keys
 * - Add indexes for frequently queried fields
 * - Set appropriate constraints (NOT NULL, unique)
 * - Use timestamps for auditing
 *
 * Replace {{tableName}} with your table name (e.g., aircraft, missions)
 * Replace {{TableName}} with PascalCase version (e.g., Aircraft, Missions)
 */

import { pgTable, uuid, varchar, timestamp, integer, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

/**
 * {{TableName}} table
 */
export const {{tableName}}Table = pgTable(
  '{{tableName}}',
  {
    // Primary key
    id: uuid('id').primaryKey().defaultRandom(),

    // Required fields
    name: varchar('name', { length: 255 }).notNull(),
    status: varchar('status', { length: 50 }).notNull().default('active'),

    // Optional fields
    description: varchar('description', { length: 1000 }),
    priority: integer('priority').default(5),
    isActive: boolean('is_active').default(true).notNull(),

    // Foreign keys (if applicable)
    userId: uuid('user_id').notNull(), // Add .references(() => usersTable.id) if relation exists

    // Timestamps (always include for auditing)
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    // Indexes for frequently queried fields
    statusIdx: index('{{tableName}}_status_idx').on(table.status),
    userIdIdx: index('{{tableName}}_user_id_idx').on(table.userId),
    createdAtIdx: index('{{tableName}}_created_at_idx').on(table.createdAt),
  })
);

/**
 * Relations (if applicable)
 */
export const {{tableName}}Relations = relations({{tableName}}Table, ({ one, many }) => ({
  // One-to-many example
  // user: one(usersTable, {
  //   fields: [{{tableName}}Table.userId],
  //   references: [usersTable.id],
  // }),

  // Many-to-one example
  // items: many({{relatedTable}}Table),
}));

/**
 * Type inference from schema
 */
export type {{TableName}} = typeof {{tableName}}Table.$inferSelect;
export type New{{TableName}} = typeof {{tableName}}Table.$inferInsert;
