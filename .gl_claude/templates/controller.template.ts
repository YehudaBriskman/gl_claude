project_name={project_name}

/**
 * Controller Template for {project_name} Backend/Auth Services
 *
 * Controllers should be THIN - only handle HTTP requests and responses.
 * Business logic belongs in services.
 *
 * Replace {{RESOURCE}} with your resource name (e.g., Aircraft, Mission)
 * Replace {{resource}} with lowercase version (e.g., aircraft, mission)
 */

import type { Context } from 'hono';
import { {{RESOURCE}}Service } from '../services/{{resource}}.service';
import {
  create{{RESOURCE}}Schema,
  update{{RESOURCE}}Schema,
  {{resource}}IdSchema,
} from '../validators/{{resource}}.validators';

export class {{RESOURCE}}Controller {
  constructor(private {{resource}}Service: {{RESOURCE}}Service) {}

  /**
   * Get all {{resource}}s
   * GET /api/{{resource}}s
   */
  async getAll(c: Context) {
    try {
      const {{resource}}s = await this.{{resource}}Service.findAll();
      return c.json({ success: true, data: {{resource}}s });
    } catch (error) {
      console.error('Error fetching {{resource}}s:', error);
      return c.json(
        {
          success: false,
          error: {
            code: 'FETCH_ERROR',
            message: 'Failed to fetch {{resource}}s',
          },
        },
        500
      );
    }
  }

  /**
   * Get single {{resource}} by ID
   * GET /api/{{resource}}s/:id
   */
  async getById(c: Context) {
    try {
      const id = c.req.param('id');
      const validated = {{resource}}IdSchema.parse(id);

      const {{resource}} = await this.{{resource}}Service.findById(validated);

      if (!{{resource}}) {
        return c.json(
          {
            success: false,
            error: {
              code: 'NOT_FOUND',
              message: '{{RESOURCE}} not found',
            },
          },
          404
        );
      }

      return c.json({ success: true, data: {{resource}} });
    } catch (error) {
      console.error('Error fetching {{resource}}:', error);
      return c.json(
        {
          success: false,
          error: {
            code: 'FETCH_ERROR',
            message: 'Failed to fetch {{resource}}',
          },
        },
        500
      );
    }
  }

  /**
   * Create new {{resource}}
   * POST /api/{{resource}}s
   */
  async create(c: Context) {
    try {
      const body = await c.req.json();
      const validated = create{{RESOURCE}}Schema.parse(body);

      const {{resource}} = await this.{{resource}}Service.create(validated);

      return c.json({ success: true, data: {{resource}} }, 201);
    } catch (error) {
      if (error instanceof ZodError) {
        return c.json(
          {
            success: false,
            error: {
              code: 'VALIDATION_ERROR',
              message: 'Invalid input',
              details: error.errors,
            },
          },
          400
        );
      }

      console.error('Error creating {{resource}}:', error);
      return c.json(
        {
          success: false,
          error: {
            code: 'CREATE_ERROR',
            message: 'Failed to create {{resource}}',
          },
        },
        500
      );
    }
  }

  /**
   * Update existing {{resource}}
   * PATCH /api/{{resource}}s/:id
   */
  async update(c: Context) {
    try {
      const id = c.req.param('id');
      const idValidated = {{resource}}IdSchema.parse(id);

      const body = await c.req.json();
      const dataValidated = update{{RESOURCE}}Schema.parse(body);

      const {{resource}} = await this.{{resource}}Service.update(idValidated, dataValidated);

      if (!{{resource}}) {
        return c.json(
          {
            success: false,
            error: {
              code: 'NOT_FOUND',
              message: '{{RESOURCE}} not found',
            },
          },
          404
        );
      }

      return c.json({ success: true, data: {{resource}} });
    } catch (error) {
      if (error instanceof ZodError) {
        return c.json(
          {
            success: false,
            error: {
              code: 'VALIDATION_ERROR',
              message: 'Invalid input',
              details: error.errors,
            },
          },
          400
        );
      }

      console.error('Error updating {{resource}}:', error);
      return c.json(
        {
          success: false,
          error: {
            code: 'UPDATE_ERROR',
            message: 'Failed to update {{resource}}',
          },
        },
        500
      );
    }
  }

  /**
   * Delete {{resource}}
   * DELETE /api/{{resource}}s/:id
   */
  async delete(c: Context) {
    try {
      const id = c.req.param('id');
      const validated = {{resource}}IdSchema.parse(id);

      const deleted = await this.{{resource}}Service.delete(validated);

      if (!deleted) {
        return c.json(
          {
            success: false,
            error: {
              code: 'NOT_FOUND',
              message: '{{RESOURCE}} not found',
            },
          },
          404
        );
      }

      return c.json({ success: true, data: { deleted: true } });
    } catch (error) {
      console.error('Error deleting {{resource}}:', error);
      return c.json(
        {
          success: false,
          error: {
            code: 'DELETE_ERROR',
            message: 'Failed to delete {{resource}}',
          },
        },
        500
      );
    }
  }
}
