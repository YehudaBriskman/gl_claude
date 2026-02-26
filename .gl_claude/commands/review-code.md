---
description: Review code against project standards and best practices
---

project_name={project_name}

Review the code the user provides or points to against {project_name} project standards. Check for:

## 1. Function Parameters (CRITICAL)
- ✅ Functions have 0-3 parameters
- ✅ If 4+ parameters needed, use options object
- ✅ Required parameters come before optional ones

## 2. TypeScript Quality
- ✅ No `any` types (use `unknown` with type guards instead)
- ✅ All functions have return type annotations
- ✅ Interfaces/types properly defined
- ✅ Strict mode enabled

## 3. Naming Conventions
- ✅ Variables/functions: camelCase
- ✅ Components/Classes: PascalCase
- ✅ Constants: UPPER_SNAKE_CASE
- ✅ Files: kebab-case
- ✅ Names are descriptive and intention-revealing

## 4. Code Structure
- ✅ Single Responsibility Principle followed
- ✅ Functions do one thing well
- ✅ Cyclomatic complexity < 10
- ✅ No deep nesting (max 3 levels)

## 5. API Patterns (Backend)
- ✅ Controllers are thin (just HTTP handling)
- ✅ Services contain business logic
- ✅ Responses follow standard format (SuccessResponse/ErrorResponse)
- ✅ Validation using Zod schemas
- ✅ Database queries use Drizzle ORM (parameterized)

## 6. React Patterns (Frontend)
- ✅ Hooks at top of component
- ✅ Event handlers grouped together
- ✅ Early returns for loading/error states
- ✅ Server state uses TanStack Query
- ✅ Props interface defined

## 7. Security
- ✅ No SQL injection vulnerabilities
- ✅ Input validation present
- ✅ No secrets in code
- ✅ Authentication on non-public endpoints

## 8. Performance
- ✅ No N+1 queries
- ✅ Database indexes on frequently queried fields
- ✅ Appropriate use of React.memo, useMemo, useCallback

Provide specific feedback with line numbers and suggestions for improvement.
