# Function Parameters Guideline

project_name={project_name}

**CRITICAL RULE: NEVER use "any" type for something. ALWAYS use unknown or/and known schema to parse it!!**

this is some of the most important rules that i have!

**CRITICAL RULE: Functions should have 0-3 parameters. Use options object for 4+ parameters.**

This is a core principle of the {project_name} codebase to improve code readability, maintainability, and reduce cognitive load.

## Why This Matters

### Problems with Many Parameters
- Hard to remember parameter order
- Easy to pass arguments in wrong order
- Difficult to add new parameters (breaks existing calls)
- Poor IDE autocomplete experience
- High cognitive load when reading code

### Benefits of Parameter Limits
- Self-documenting code (object keys show what each value means)
- Easy to extend (add new properties to object)
- Named parameters improve readability
- Type safety with TypeScript interfaces
- Easier testing and mocking

## The Rule

### 0-1 Parameters: Direct Usage
```typescript
// GOOD: No parameters
function getCurrentTime(): Date {
  return new Date();
}

// GOOD: Single parameter
function getUserById(id: string): Promise<User> {
  return db.query.users.findFirst({ where: eq(users.id, id) });
}
```

### 2-3 Parameters: Destructure Directly
```typescript
// GOOD: 2-3 parameters
function createUser(email: string, password: string): Promise<User> {
  return authService.register(email, password);
}

function updateStatus(id: string, status: Status, reason?: string): Promise<void> {
  return statusService.update(id, status, reason);
}
```

### 4+ Parameters: Use Options Object
```typescript
// BAD: Too many parameters
function createMission(
  name: string,
  aircraftId: string,
  startDate: Date,
  endDate: Date,
  priority: number,
  notes?: string
) {
  // implementation
}

// GOOD: Options object
interface CreateMissionOptions {
  name: string;
  aircraftId: string;
  startDate: Date;
  endDate: Date;
  priority: number;
  notes?: string;
}

function createMission(options: CreateMissionOptions) {
  // implementation
}

// Usage is self-documenting
createMission({
  name: 'Training Flight',
  aircraftId: 'abc-123',
  startDate: new Date('2024-01-15'),
  endDate: new Date('2024-01-16'),
  priority: 5,
  notes: 'First training session',
});
```

## Language-Specific Examples

### TypeScript/JavaScript (Backend Services)

```typescript
// BAD
function scheduleMaintenence(
  aircraftId: string,
  taskType: string,
  scheduledDate: Date,
  technician: string,
  estimatedHours: number,
  parts: string[]
) {}

// GOOD
interface ScheduleMaintenanceOptions {
  aircraftId: string;
  taskType: string;
  scheduledDate: Date;
  technician: string;
  estimatedHours: number;
  parts: string[];
}

function scheduleMaintenence(options: ScheduleMaintenanceOptions) {
  const { aircraftId, taskType, scheduledDate } = options;
  // implementation
}
```

### React Components (Frontend)

```typescript
// BAD: Too many props
interface AircraftCardProps {
  id: string;
  name: string;
  status: string;
  tailNumber: string;
  location: string;
  lastMaintenance: Date;
  onClick: () => void;
}

export function AircraftCard({
  id,
  name,
  status,
  tailNumber,
  location,
  lastMaintenance,
  onClick,
}: AircraftCardProps) {}

// GOOD: Group related data
interface Aircraft {
  id: string;
  name: string;
  status: string;
  tailNumber: string;
  location: string;
  lastMaintenance: Date;
}

interface AircraftCardProps {
  aircraft: Aircraft;
  onClick: () => void;
}

export function AircraftCard({ aircraft, onClick }: AircraftCardProps) {
  const { name, status, tailNumber } = aircraft;
  // implementation
}
```

### Python (Algorithm Service)

```python
# BAD
def optimize_schedule(
    aircraft_ids: list[str],
    mission_requirements: list[dict],
    start_date: str,
    end_date: str,
    constraints: dict,
    weights: dict,
    max_iterations: int = 1000
):
    pass

# GOOD
from pydantic import BaseModel

class ScheduleOptimizationRequest(BaseModel):
    aircraft_ids: list[str]
    mission_requirements: list[dict]
    start_date: str
    end_date: str
    constraints: dict
    weights: dict
    max_iterations: int = 1000

def optimize_schedule(request: ScheduleOptimizationRequest):
    # Access as request.aircraft_ids, request.start_date, etc.
    pass
```

## Edge Cases

### Required vs. Optional Parameters
```typescript
// GOOD: Required first, optional last
function findUsers(query: string, limit?: number, offset?: number) {
  // implementation
}

// BETTER: Options object makes optional parameters clearer
interface FindUsersOptions {
  query: string;
  limit?: number;
  offset?: number;
}

function findUsers(options: FindUsersOptions) {
  const { query, limit = 10, offset = 0 } = options;
  // implementation
}
```

### Boolean Flags
```typescript
// BAD: Multiple boolean flags are confusing
function formatData(
  data: any[],
  includeHeaders: boolean,
  sortAscending: boolean,
  prettyPrint: boolean
) {}

// GOOD: Options object with named properties
interface FormatOptions {
  includeHeaders?: boolean;
  sortAscending?: boolean;
  prettyPrint?: boolean;
}

function formatData(data: any[], options?: FormatOptions) {
  const { includeHeaders = true, sortAscending = true, prettyPrint = false } = options || {};
  // implementation
}
```

### Destructuring in Parameters
```typescript
// GOOD: Can destructure directly when 2-3 params
function updateUser({ id, updates }: { id: string; updates: UserUpdates }) {
  // implementation
}

// ALSO GOOD: Named interface
interface UpdateUserParams {
  id: string;
  updates: UserUpdates;
}

function updateUser({ id, updates }: UpdateUserParams) {
  // implementation
}
```

## Refactoring Checklist

When you encounter a function with 4+ parameters:

1. **Group related parameters** into objects
   - Dates, times → `schedule: ScheduleInfo`
   - IDs, references → `references: ReferenceIds`
   - Configuration → `config: OperationConfig`

2. **Create a well-named interface** for the options object
   - Use descriptive name: `CreateMissionOptions`, not `Params`
   - Document each property
   - Mark optional properties clearly

3. **Provide sensible defaults** in the function body
   ```typescript
   function processData(options: ProcessOptions) {
     const { limit = 10, offset = 0, sortBy = 'createdAt' } = options;
   }
   ```

4. **Update all call sites** to use object syntax
   ```typescript
   // Before
   processData(data, 100, 0, 'name', true);

   // After
   processData({ data, limit: 100, offset: 0, sortBy: 'name', includeMetadata: true });
   ```

## Tools & Automation

### ESLint Rule (if available)
```json
{
  "rules": {
    "max-params": ["error", 3]
  }
}
```

### Code Review Checklist
- [ ] Functions have 0-3 parameters
- [ ] Options interfaces are properly typed
- [ ] Required parameters come before optional
- [ ] Destructuring is used for clarity
- [ ] Default values are provided where appropriate

## Exceptions

Very rare cases where 4+ parameters might be acceptable:

1. **Math/calculation utilities** with well-known conventions
   ```typescript
   // Acceptable: Well-understood parameter order
   function calculateDistance(x1: number, y1: number, x2: number, y2: number) {
     return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
   }
   ```

2. **Framework/library callbacks** matching external API
   ```typescript
   // Acceptable: Matching Express middleware signature
   function middleware(req: Request, res: Response, next: NextFunction) {}
   ```

**However**, even in these cases, consider if an options object would be clearer.

## Summary

- **Target: 0-3 parameters** per function
- **4+ parameters**: Use options object with TypeScript interface
- **Benefits**: Readability, maintainability, extensibility
- **Refactor**: Group related params, provide defaults, update call sites
- **Enforce**: Code reviews, ESLint, team conventions
