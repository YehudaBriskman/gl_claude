# .claude Configuration - Development Standards

This file provides project-specific guidance for Claude Code. Customize this template for your project's needs.

## Core Development Principles

### 1. Generic & Reusable Code
- Write functions and components that can be reused across the codebase
- Avoid hardcoding values; use configuration and environment variables
- Create abstractions only when there are 3+ similar use cases (Rule of Three)
- Favor composition over inheritance

### 2. Clean & Understandable Code
- Use descriptive, intention-revealing names for variables, functions, and types
- Functions should do one thing and do it well (Single Responsibility Principle)
- Keep cyclomatic complexity low (max 10 per function)
- Write self-documenting code; comments explain "why", not "what"

### 3. Minimal Function Parameters (CRITICAL)
**Target: 0-3 parameters per function**

- For 4+ parameters, use a single options object with typed properties
- Required parameters come first, optional parameters last
- Use TypeScript interfaces/types to document parameter shapes

**Example:**
```typescript
// BAD: Too many parameters
function createItem(id: string, name: string, type: string, status: string, location: string, capacity: number) {}

// GOOD: Use options object
interface CreateItemOptions {
  id: string;
  name: string;
  type: string;
  status: string;
  location: string;
  capacity: number;
}
function createItem(options: CreateItemOptions) {}

// BEST: Separate data from behavior
function createItem(data: ItemData) {}
```

### 4. Consistent Data Transfer Structure
Standardize how data flows through your application:

#### API Response Format (if applicable)
```typescript
// Success Response
interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

// Error Response
interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
```

#### Request/Response Naming Conventions
- List endpoints: `GET /api/{resources}` returns `{ data: Resource[] }`
- Get single: `GET /api/{resources}/:id` returns `{ data: Resource }`
- Create: `POST /api/{resources}` accepts `CreateResourceDto`, returns `{ data: Resource }`
- Update: `PATCH /api/{resources}/:id` accepts `UpdateResourceDto`, returns `{ data: Resource }`
- Delete: `DELETE /api/{resources}/:id` returns `{ success: true }`

### 5. Project Structure Consistency

Adapt this structure to your project type:

**Backend Service:**
```
service/
├── src/
│   ├── controllers/     # Request handlers (thin layer)
│   ├── services/        # Business logic (thick layer)
│   ├── models/          # Data models
│   ├── routes/          # Route definitions
│   ├── middlewares/     # Request processing
│   ├── utils/           # Shared utilities
│   └── types/           # Type definitions
├── tests/               # Test files mirror src structure
└── .env.example         # Environment template
```

**Frontend Application:**
```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── ui/          # Base UI components
│   │   └── features/    # Feature-specific components
│   ├── pages/           # Route components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API clients
│   ├── utils/           # Utilities
│   └── types/           # Type definitions
└── tests/
```

## Quality Standards

### Code Quality
- Enable strict mode in TypeScript/linters
- No `any` types; use `unknown` and type guards instead
- Follow consistent code formatting (Prettier, ESLint, etc.)
- Write meaningful variable and function names

### Performance
- Avoid N+1 query patterns
- Use appropriate indexes for database queries
- Memoize expensive computations
- Lazy load when appropriate

### Security
- Input validation on all external boundaries
- Use parameterized queries (prevent SQL injection)
- XSS prevention: sanitize user input
- Authentication on non-public endpoints
- Rate limiting on APIs
- Secrets in environment variables, never in code

## Development Workflow

1. **Planning**: Understand requirements before coding
2. **Type-First**: Define interfaces/types before implementation (if using TypeScript)
3. **Validate**: Add validation at system boundaries
4. **Test**: Write tests alongside features
5. **Document**: Update documentation when patterns change

## Customization Instructions

To customize this file for your project:

1. **Update Project Structure**: Reflect your actual directory organization
2. **Define API Patterns**: Document your API conventions (REST, GraphQL, gRPC)
3. **Add Tech Stack**: List your frameworks, libraries, and tools
4. **Document Patterns**: Add project-specific patterns and anti-patterns
5. **Set Standards**: Define your code quality metrics and requirements

## Getting Help

- Check `.claude/README.md` for folder structure overview
- Review `.claude/guidelines/` for specific coding standards
- Use `.claude/agents/` for specialized task guidance
- Run `.claude/commands/` for common operations
- Reference `.claude/templates/` for code patterns
