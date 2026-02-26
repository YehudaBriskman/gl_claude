# Naming Conventions Guideline

project_name={project_name}

Clear, consistent naming is essential for maintainable code. Names should reveal intent and be self-documenting.


**CRITICAL RULE: NEVER use "any" type for something. ALWAYS use unknown or/and known schema to parse it!!**

this is some of the most important rules that i have!

## General Principles

### 1. Intention-Revealing Names
```typescript
// BAD: Cryptic, requires comments
const d = 86400; // seconds in a day

// GOOD: Self-explanatory
const SECONDS_IN_DAY = 86400;
```

### 2. Avoid Mental Mapping
```typescript
// BAD: What is 'a'?
const a = getUserById(id);

// GOOD: Clear what it contains
const user = getUserById(id);
```

### 3. Use Pronounceable Names
```typescript
// BAD: Hard to discuss
const genymdhms = () => new Date().toISOString();

// GOOD: Easy to talk about
const generateTimestamp = () => new Date().toISOString();
```

### 4. Use Searchable Names
```typescript
// BAD: Hard to search for
if (status === 1) {}

// GOOD: Searchable and meaningful
const STATUS_ACTIVE = 1;
if (status === STATUS_ACTIVE) {}
```

## Language-Specific Conventions

### TypeScript/JavaScript

#### Variables & Functions: camelCase
```typescript
const userName = 'John';
const totalCount = 42;

function getUserById(id: string) {}
function calculateTotalPrice(items: Item[]) {}
```

#### Classes & Interfaces: PascalCase
```typescript
class AircraftService {}
class MaintenanceLog {}

interface User {}
interface MissionRequirements {}

type AircraftStatus = 'active' | 'maintenance' | 'retired';
```

#### Constants: UPPER_SNAKE_CASE
```typescript
const API_BASE_URL = 'http://localhost:3001';
const MAX_RETRIES = 3;
const DEFAULT_PAGE_SIZE = 20;
```

#### Private Fields: prefix with _
```typescript
class AircraftController {
  private _service: AircraftService;

  constructor(service: AircraftService) {
    this._service = service;
  }
}
```

#### Boolean Variables: use is/has/can prefix
```typescript
const isActive = true;
const hasPermission = false;
const canEdit = true;
const shouldValidate = false;
```

### React Components

#### Components: PascalCase
```typescript
function AircraftCard() {}
function MissionList() {}
function UserProfile() {}
```

#### Custom Hooks: camelCase with "use" prefix
```typescript
function useAuth() {}
function useAircraftData(id: string) {}
function useLocalStorage(key: string) {}
```

#### Props Interfaces: ComponentName + Props
```typescript
interface AircraftCardProps {}
interface MissionListProps {}
interface UserProfileProps {}
```

#### Event Handlers: on/handle prefix
```typescript
// Component props use "on"
interface ButtonProps {
  onClick: () => void;
  onSubmit: (data: FormData) => void;
}

// Internal handlers use "handle"
function AircraftForm() {
  const handleSubmit = (data: FormData) => {};
  const handleCancel = () => {};

  return <form onSubmit={handleSubmit} />;
}
```

### Files & Directories

#### Files: kebab-case
```
aircraft-service.ts
user-controller.ts
mission-validator.ts
aircraft-card.tsx
use-auth.ts
```

#### Component Files: PascalCase or kebab-case (choose one, be consistent)
```
// Option 1: PascalCase (matches component name)
AircraftCard.tsx
MissionList.tsx

// Option 2: kebab-case (consistent with other files)
aircraft-card.tsx
mission-list.tsx

// {project_name} Project: Use kebab-case
```

#### Directories: kebab-case
```
src/components/
src/server/controllers/
src/db/schema/
src/hooks/api/
```

### Database Schema (Drizzle)

#### Tables: plural snake_case
```typescript
export const aircraft = pgTable('aircraft', {});
export const missions = pgTable('missions', {});
export const maintenanceLogs = pgTable('maintenance_logs', {});
```

#### Columns: snake_case
```typescript
{
  id: uuid('id'),
  tailNumber: varchar('tail_number'),
  createdAt: timestamp('created_at'),
  isActive: boolean('is_active'),
}
```

#### Indexes: table_column_idx
```typescript
index('aircraft_status_idx').on(table.status)
index('missions_aircraft_id_idx').on(table.aircraftId)
```

### Python (Algorithm Service)

#### Variables & Functions: snake_case
```python
user_name = "John"
total_count = 42

def get_user_by_id(user_id: str):
    pass

def calculate_total_price(items: list[Item]):
    pass
```

#### Classes: PascalCase
```python
class AircraftOptimizer:
    pass

class ScheduleRequest:
    pass
```

#### Constants: UPPER_SNAKE_CASE
```python
API_BASE_URL = "http://localhost:3001"
MAX_ITERATIONS = 1000
DEFAULT_TIMEOUT = 30
```

#### Private Methods: prefix with _
```python
class Optimizer:
    def _validate_input(self, data):
        pass

    def _calculate_score(self, solution):
        pass
```

## Domain-Specific Naming

### REST API Endpoints

#### Resource Names: plural kebab-case
```
GET    /api/aircraft
GET    /api/aircraft/:id
POST   /api/aircraft
PATCH  /api/aircraft/:id
DELETE /api/aircraft/:id

GET    /api/maintenance-logs
POST   /api/mission-schedules
```

#### Query Parameters: camelCase
```
GET /api/aircraft?limit=10&offset=20&sortBy=createdAt&sortOrder=desc
```

### Environment Variables: UPPER_SNAKE_CASE
```bash
DATABASE_URL=postgresql://...
API_BASE_URL=http://localhost:3001
INTERNAL_API_KEY=secret123
NODE_ENV=development
```

### Git Branches: kebab-case with prefix
```
feature/batch-scheduling
bugfix/mission-validation
hotfix/auth-token-expiry
chore/update-dependencies
```

### Git Commits: conventional commits
```
feat: add batch mission scheduling
fix: resolve aircraft status validation bug
docs: update API documentation
refactor: simplify controller error handling
test: add unit tests for mission service
```

## Naming Patterns

### Collections: Plural
```typescript
const users = await fetchUsers();
const missions = await getMissions();
const aircraft = await getAircraft(); // already plural
```

### Single Items: Singular
```typescript
const user = users[0];
const mission = await getMissionById(id);
const aircraft = aircraftList.find(a => a.id === id);
```

### Iterators: Singular or Abbreviation
```typescript
// Singular
users.forEach(user => console.log(user.name));

// Abbreviation (if context is clear)
users.map(u => u.id);

// Index
users.forEach((user, index) => {});
users.forEach((user, i) => {}); // acceptable for simple loops
```

### Counts: Use count/total prefix
```typescript
const userCount = users.length;
const totalMissions = missions.length;
const activeAircraftCount = aircraft.filter(a => a.isActive).length;
```

### Flags: Boolean naming
```typescript
const isLoading = true;
const hasError = false;
const canEdit = checkPermission();
const shouldRedirect = !isAuthenticated;
```

## Anti-Patterns to Avoid

### 1. Single Letter Names (except in small scopes)
```typescript
// BAD
const u = getUser();
const m = missions[0];

// GOOD
const user = getUser();
const mission = missions[0];

// ACCEPTABLE: Small scope
missions.map(m => m.id); // clear from context
[1, 2, 3].reduce((acc, n) => acc + n, 0); // common convention
```

### 2. Meaningless Names
```typescript
// BAD
const data = fetchData();
const info = getInfo();
const temp = calculate();

// GOOD
const userData = fetchUserData();
const aircraftInfo = getAircraftInfo();
const totalPrice = calculateTotalPrice();
```

### 3. Redundant Context
```typescript
// BAD: Repeating context
class User {
  userName: string;
  userEmail: string;
  userRole: string;
}

// GOOD: Context is implied by class
class User {
  name: string;
  email: string;
  role: string;
}

// BAD: Filename repeats directory
components/aircraft/aircraft-card.tsx

// GOOD
components/aircraft/card.tsx // or just aircraft-card.tsx if not in subdirectory
```

### 4. Hungarian Notation (type prefixes)
```typescript
// BAD: Hungarian notation not needed with TypeScript
const strName = "John";
const intCount = 42;
const bIsActive = true;

// GOOD: Types are clear
const name: string = "John";
const count: number = 42;
const isActive: boolean = true;
```

### 5. Abbreviations (unless well-known)
```typescript
// BAD: Unclear abbreviations
const usrMgr = new UserManager();
const acft = getAircraft();

// GOOD: Spell it out
const userManager = new UserManager();
const aircraft = getAircraft();

// ACCEPTABLE: Well-known abbreviations
const url = "http://...";
const id = "123";
const html = "<div></div>";
const api = new APIClient();
```

## Naming Checklist

When naming something, ask:

- [ ] Is it pronounceable and searchable?
- [ ] Does it reveal intent without comments?
- [ ] Is it consistent with project conventions?
- [ ] Is the scope appropriate for the name length?
- [ ] Does it avoid mental mapping?
- [ ] Is it specific enough to be meaningful?
- [ ] Does it follow the case convention for its type?

## Summary

| Type | Convention | Example |
|------|------------|---------|
| Variables | camelCase | `userName`, `totalCount` |
| Functions | camelCase | `getUserById`, `calculateTotal` |
| Classes | PascalCase | `AircraftService`, `User` |
| Interfaces | PascalCase | `MissionData`, `CreateOptions` |
| Constants | UPPER_SNAKE_CASE | `API_URL`, `MAX_RETRIES` |
| Files | kebab-case | `aircraft-service.ts` |
| Directories | kebab-case | `server/controllers/` |
| Components | PascalCase | `AircraftCard`, `MissionList` |
| Hooks | camelCase + use | `useAuth`, `useAircraftData` |
| DB Tables | snake_case plural | `aircraft`, `missions` |
| DB Columns | snake_case | `tail_number`, `created_at` |
| API Routes | kebab-case plural | `/api/aircraft`, `/api/missions` |
| Env Vars | UPPER_SNAKE_CASE | `DATABASE_URL` |

Remember: **Clarity over cleverness**. Take the extra seconds to write a clear name.
