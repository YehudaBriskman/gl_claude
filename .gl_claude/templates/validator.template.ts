project_name={project_name}

/**
 * Validator Template for {project_name} Backend/Auth Services
 *
 * Use Zod for all validation at service boundaries.
 * Keep validators in separate files for reusability.
 *
 * Replace {{RESOURCE}} with your resource name (e.g., Aircraft, Mission)
 * Replace {{resource}} with lowercase version (e.g., aircraft, mission)
 */

import { z } from 'zod';

/**
 * Schema for creating a new {{resource}}
 */
export const create{{RESOURCE}}Schema = z.object({
  name: z.string().min(1, '{{RESOURCE}} name is required').max(100),
  // Add more fields as needed
  status: z.enum(['active', 'inactive', 'pending']).default('pending'),
  // Example: nested object
  metadata: z.object({
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }).optional(),
  // Example: number validation
  priority: z.number().int().min(0).max(10).default(5),
  // Example: date validation
  scheduledAt: z.string().datetime().optional(),
});

/**
 * Schema for updating an existing {{resource}}
 * All fields optional (partial update)
 */
export const update{{RESOURCE}}Schema = create{{RESOURCE}}Schema.partial();

/**
 * Schema for {{resource}} ID validation
 */
export const {{resource}}IdSchema = z.string().uuid('Invalid {{resource}} ID format');

/**
 * Schema for query parameters (filtering, pagination)
 */
export const {{resource}}QuerySchema = z.object({
  limit: z.string().transform(Number).pipe(z.number().int().min(1).max(100)).optional(),
  offset: z.string().transform(Number).pipe(z.number().int().min(0)).optional(),
  status: z.enum(['active', 'inactive', 'pending']).optional(),
  sortBy: z.enum(['createdAt', 'name', 'priority']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

/**
 * Type inference from schemas
 */
export type Create{{RESOURCE}}Dto = z.infer<typeof create{{RESOURCE}}Schema>;
export type Update{{RESOURCE}}Dto = z.infer<typeof update{{RESOURCE}}Schema>;
export type {{RESOURCE}}Query = z.infer<typeof {{resource}}QuerySchema>;

/**
 * Custom validator example with refinement
 */
export const custom{{RESOURCE}}Schema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
}).refine(
  (data) => new Date(data.endDate) > new Date(data.startDate),
  {
    message: 'End date must be after start date',
    path: ['endDate'],
  }
);
