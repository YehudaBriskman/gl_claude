# Data Transfer Patterns Guideline

project_name={project_name}

This document defines standard patterns for data transfer across the {project_name} microservices architecture.

## Principles

**CRITICAL RULE: NEVER use "any" type for something. ALWAYS use unknown or/and known schema to parse it!!**

this is some of the most important rules that i have!

1. **Consistency**: All services use the same response format
2. **Type Safety**: Leverage TypeScript and `@{project_name}/types` package
3. **Clarity**: Responses are self-documenting
4. **Efficiency**: Minimize round trips with batch endpoints

## Standard Response Format

### Success Response

```typescript
interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    [key: string]: any;
  };
}
```

### Error Response

```typescript
interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
```

### Implementation

```typescript
// Backend service helper functions
export function successResponse<T>(data: T, meta?: Record<string, any>) {
  return {
    success: true as const,
    data,
    ...(meta && { meta }),
  };
}

export function errorResponse(code: string, message: string, details?: unknown) {
  return {
    success: false as const,
    error: { code, message, details },
  };
}

// Usage in controller
async getAll(c: Context) {
  const aircraft = await this.service.findAll();
  return c.json(successResponse(aircraft));
}

async create(c: Context) {
  try {
    const data = await c.req.json();
    const validated = schema.parse(data);
    const result = await this.service.create(validated);
    return c.json(successResponse(result), 201);
  } catch (error) {
    return c.json(errorResponse('CREATE_ERROR', 'Failed to create resource'), 500);
  }
}
```

## RESTful Endpoint Patterns

### Resource Naming

```typescript
// List all resources
GET /api/{resources}
Response: SuccessResponse<Resource[]>

// Get single resource
GET /api/{resources}/:id
Response: SuccessResponse<Resource>

// Create resource
POST /api/{resources}
Body: CreateResourceDto
Response: SuccessResponse<Resource>

// Update resource
PATCH /api/{resources}/:id
Body: UpdateResourceDto
Response: SuccessResponse<Resource>

// Delete resource
DELETE /api/{resources}/:id
Response: SuccessResponse<{ deleted: boolean }>
```

### Examples

```typescript
// Aircraft endpoints
GET    /api/aircraft          → { success: true, data: Aircraft[] }
GET    /api/aircraft/:id      → { success: true, data: Aircraft }
POST   /api/aircraft          → { success: true, data: Aircraft }
PATCH  /api/aircraft/:id      → { success: true, data: Aircraft }
DELETE /api/aircraft/:id      → { success: true, data: { deleted: true } }

// Mission endpoints
GET    /api/missions          → { success: true, data: Mission[] }
POST   /api/missions          → { success: true, data: Mission }

// Nested resources
GET    /api/aircraft/:id/missions  → { success: true, data: Mission[] }
```

## Pagination Pattern

### Request

```typescript
GET /api/aircraft?limit=20&offset=0&sortBy=createdAt&sortOrder=desc
```

### Response

```typescript
{
  "success": true,
  "data": [...], // 20 items
  "meta": {
    "limit": 20,
    "offset": 0,
    "total": 150,
    "page": 1,
    "totalPages": 8
  }
}
```

### Implementation

```typescript
interface PaginationParams {
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

async function findAll(params: PaginationParams) {
  const { limit = 20, offset = 0, sortBy = 'createdAt', sortOrder = 'desc' } = params;

  const [data, total] = await Promise.all([
    db.query.aircraft.findMany({
      limit,
      offset,
      orderBy: sortOrder === 'desc' ? desc(sortBy) : asc(sortBy),
    }),
    db.select({ count: count() }).from(aircraftTable),
  ]);

  return {
    data,
    meta: {
      limit,
      offset,
      total: total[0].count,
      page: Math.floor(offset / limit) + 1,
      totalPages: Math.ceil(total[0].count / limit),
    },
  };
}
```

## Batch Endpoints Pattern

To reduce N+1 requests, provide batch endpoints for fetching multiple resources.

### Request

```typescript
POST /api/internal/aircraft/batch
Body: { ids: string[] }
```

### Response

```typescript
{
  "success": true,
  "data": Aircraft[]
}
```

### Implementation

```typescript
// Backend service
async findByIds(ids: string[]): Promise<Aircraft[]> {
  return this.db.query.aircraft.findMany({
    where: inArray(aircraftTable.id, ids),
  });
}

// Controller
async getBatch(c: Context) {
  const { ids } = await c.req.json();
  const aircraft = await this.service.findByIds(ids);
  return c.json(successResponse(aircraft));
}
```

### Frontend Usage

```typescript
// Instead of N requests
const aircraft = await Promise.all(
  ids.map(id => aircraftService.getById(id))
);

// Use batch endpoint (1 request)
const aircraft = await aircraftService.getBatch(ids);
```

## Service-to-Service Communication

### Internal API Security

```typescript
// Calling service (backend → auth)
async getUsersByIds(userIds: string[]): Promise<User[]> {
  const response = await fetch(`${AUTH_SERVICE_URL}/api/internal/users/batch`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Internal-API-Key': process.env.INTERNAL_API_KEY!,
    },
    body: JSON.stringify({ ids: userIds }),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch users from auth service');
  }

  const result: SuccessResponse<User[]> = await response.json();
  return result.data;
}
```

### Error Handling

```typescript
// Receiving service (auth)
async function internalBatchHandler(c: Context) {
  try {
    const { ids } = await c.req.json();

    if (!ids || !Array.isArray(ids)) {
      return c.json(
        errorResponse('INVALID_INPUT', 'ids must be an array'),
        400
      );
    }

    const users = await userService.findByIds(ids);
    return c.json(successResponse(users));
  } catch (error) {
    console.error('Batch fetch error:', error);
    return c.json(
      errorResponse('FETCH_ERROR', 'Failed to fetch users'),
      500
    );
  }
}
```

## Type Safety with @{project_name}/types

### Shared Type Package

```typescript
// types/src/index.ts
export interface Aircraft {
  id: string;
  tailNumber: string;
  type: AircraftType;
  status: AircraftStatus;
  createdAt: Date;
}

export type AircraftType = 'fighter' | 'transport' | 'helicopter';
export type AircraftStatus = 'active' | 'maintenance' | 'retired';

export interface CreateAircraftDto {
  tailNumber: string;
  type: AircraftType;
  status?: AircraftStatus;
}

export interface UpdateAircraftDto {
  tailNumber?: string;
  type?: AircraftType;
  status?: AircraftStatus;
}

export interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: Record<string, any>;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
```

### Usage in Services

```typescript
// Backend
import type { Aircraft, CreateAircraftDto } from '@{project_name}/types';

export class AircraftService {
  async create(data: CreateAircraftDto): Promise<Aircraft> {
    // Implementation
  }
}

// Frontend
import type { Aircraft, SuccessResponse } from '@{project_name}/types';

export const aircraftService = {
  async getAll(): Promise<Aircraft[]> {
    const response = await fetch('/api/aircraft');
    const result: SuccessResponse<Aircraft[]> = await response.json();
    return result.data;
  }
};
```

## Error Code Standards

### Standard Error Codes

```typescript
// 400 - Client Errors
'VALIDATION_ERROR'     // Invalid input data
'INVALID_INPUT'        // Malformed request
'MISSING_FIELD'        // Required field missing

// 401 - Authentication
'UNAUTHORIZED'         // Not authenticated
'INVALID_TOKEN'        // Token expired or invalid

// 403 - Authorization
'FORBIDDEN'            // Insufficient permissions
'ACCESS_DENIED'        // Resource access denied

// 404 - Not Found
'NOT_FOUND'            // Resource doesn't exist
'ROUTE_NOT_FOUND'      // Endpoint doesn't exist

// 409 - Conflict
'ALREADY_EXISTS'       // Duplicate resource
'CONFLICT'             // State conflict

// 500 - Server Errors
'INTERNAL_ERROR'       // Unexpected server error
'DATABASE_ERROR'       // Database operation failed
'SERVICE_UNAVAILABLE'  // Dependent service down
```

### Usage

```typescript
// In controllers
if (!aircraft) {
  return c.json(
    errorResponse('NOT_FOUND', `Aircraft with id ${id} not found`),
    404
  );
}

if (error instanceof ZodError) {
  return c.json(
    errorResponse('VALIDATION_ERROR', 'Invalid input', error.errors),
    400
  );
}

// In frontend
try {
  await createAircraft(data);
} catch (error) {
  if (error.code === 'VALIDATION_ERROR') {
    showValidationErrors(error.details);
  } else if (error.code === 'ALREADY_EXISTS') {
    showError('Aircraft with this tail number already exists');
  } else {
    showError('An unexpected error occurred');
  }
}
```

## Best Practices

### 1. Always Use Standard Response Format

```typescript
// ALWAYS include success field
return c.json({ success: true, data: aircraft });

// NEVER return raw data
return c.json(aircraft); // ❌ Wrong
```

### 2. Batch Operations When Possible

```typescript
// ❌ N+1 problem
for (const id of aircraftIds) {
  const aircraft = await getAircraftById(id);
}

// ✅ Batch request
const aircraft = await getAircraftBatch(aircraftIds);
```

### 3. Use Proper HTTP Status Codes

```typescript
// Success
200 OK          // GET, PATCH, DELETE
201 Created     // POST
204 No Content  // DELETE (alternative)

// Client Errors
400 Bad Request     // Validation failed
401 Unauthorized    // Not authenticated
403 Forbidden       // Insufficient permissions
404 Not Found       // Resource doesn't exist
409 Conflict        // Duplicate or conflict

// Server Errors
500 Internal Server Error
503 Service Unavailable
```

### 4. Include Helpful Error Details

```typescript
return errorResponse(
  'VALIDATION_ERROR',
  'Invalid aircraft data',
  {
    fields: {
      tailNumber: 'Must be alphanumeric',
      type: 'Must be one of: fighter, transport, helicopter',
    },
  }
);
```

## Checklist

- [ ] All endpoints use SuccessResponse/ErrorResponse format
- [ ] Types defined in @{project_name}/types package
- [ ] Batch endpoints provided for frequently accessed resources
- [ ] Pagination implemented for list endpoints
- [ ] Standard error codes used
- [ ] Internal API calls include X-Internal-API-Key header
- [ ] HTTP status codes align with response type
- [ ] Error messages are clear and actionable
