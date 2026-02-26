project_name={project_name}

/**
 * Service Template for {project_name} Backend/Auth Services
 *
 * Services should be THICK - contain all business logic.
 * Use transactions for multi-step database operations.
 * Functions should have 0-3 parameters (use options object if more).
 *
 * Replace {{RESOURCE}} with your resource name (e.g., Aircraft, Mission)
 * Replace {{resource}} with lowercase version (e.g., aircraft, mission)
 */

import { eq } from 'drizzle-orm';
import type { Database } from '../db';
import { {{resource}}Table } from '../db/schema';
import type {
  Create{{RESOURCE}}Dto,
  Update{{RESOURCE}}Dto,
  {{RESOURCE}},
} from '../types';

export class {{RESOURCE}}Service {
  constructor(private db: Database) {}

  /**
   * Find all {{resource}}s
   */
  async findAll(): Promise<{{RESOURCE}}[]> {
    return this.db.query.{{resource}}s.findMany({
      orderBy: ({{resource}}s, { desc }) => [desc({{resource}}s.createdAt)],
    });
  }

  /**
   * Find {{resource}} by ID
   */
  async findById(id: string): Promise<{{RESOURCE}} | null> {
    const result = await this.db.query.{{resource}}s.findFirst({
      where: ({{resource}}s, { eq }) => eq({{resource}}s.id, id),
    });

    return result || null;
  }

  /**
   * Create new {{resource}}
   */
  async create(data: Create{{RESOURCE}}Dto): Promise<{{RESOURCE}}> {
    return this.db.transaction(async (tx) => {
      const [{{resource}}] = await tx
        .insert({{resource}}Table)
        .values({
          ...data,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();

      // Add additional business logic here:
      // - Audit logging
      // - Notifications
      // - Related record updates
      // - External API calls

      return {{resource}};
    });
  }

  /**
   * Update existing {{resource}}
   */
  async update(id: string, data: Update{{RESOURCE}}Dto): Promise<{{RESOURCE}} | null> {
    return this.db.transaction(async (tx) => {
      const [{{resource}}] = await tx
        .update({{resource}}Table)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(eq({{resource}}Table.id, id))
        .returning();

      if (!{{resource}}) {
        return null;
      }

      // Add additional business logic here:
      // - Audit logging
      // - Notifications
      // - Validation of state transitions
      // - Related record updates

      return {{resource}};
    });
  }

  /**
   * Delete {{resource}}
   */
  async delete(id: string): Promise<boolean> {
    return this.db.transaction(async (tx) => {
      const result = await tx
        .delete({{resource}}Table)
        .where(eq({{resource}}Table.id, id))
        .returning();

      if (result.length === 0) {
        return false;
      }

      // Add additional business logic here:
      // - Audit logging
      // - Cleanup of related records
      // - Notifications

      return true;
    });
  }

  /**
   * Example: Method with options object (4+ parameters)
   */
  interface Find{{RESOURCE}}sOptions {
    limit?: number;
    offset?: number;
    status?: string;
    sortBy?: 'createdAt' | 'name';
  }

  async find{{RESOURCE}}s(options: Find{{RESOURCE}}sOptions): Promise<{{RESOURCE}}[]> {
    const { limit = 10, offset = 0, status, sortBy = 'createdAt' } = options;

    // Build query based on options
    // This is just an example - adjust to your needs
    return this.db.query.{{resource}}s.findMany({
      where: status
        ? ({{resource}}s, { eq }) => eq({{resource}}s.status, status)
        : undefined,
      limit,
      offset,
      orderBy: ({{resource}}s, { desc }) => [desc({{resource}}s[sortBy])],
    });
  }
}
