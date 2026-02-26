---
description: Refactor code to follow project standards and improve maintainability
---

project_name={project_name}

Refactor the provided code to align with {project_name} project standards. Focus on:

## 1. Parameter Reduction
If any function has 4+ parameters, refactor to use an options object:

```typescript
// BEFORE
function createMission(name: string, aircraftId: string, start: Date, end: Date, priority: number) {}

// AFTER
interface CreateMissionOptions {
  name: string;
  aircraftId: string;
  start: Date;
  end: Date;
  priority: number;
}
function createMission(options: CreateMissionOptions) {}
```

## 2. Function Decomposition
If any function is > 50 lines or does multiple things, split it:

```typescript
// BEFORE
function processData(data: any[]) {
  // 100 lines doing many things
}

// AFTER
function processData(data: DataType[]) {
  const validated = validateData(data);
  const transformed = transformData(validated);
  return saveData(transformed);
}

function validateData(data: DataType[]) { /* ... */ }
function transformData(data: DataType[]) { /* ... */ }
function saveData(data: DataType[]) { /* ... */ }
```

## 3. Type Safety
Replace `any` with proper types:

```typescript
// BEFORE
function handleData(data: any) {
  return data.something;
}

// AFTER
interface DataShape {
  something: string;
}
function handleData(data: DataShape) {
  return data.something;
}
```

## 4. Error Handling
Add proper error handling:

```typescript
// BEFORE
const data = await fetchData();
processData(data);

// AFTER
try {
  const data = await fetchData();
  if (!data) {
    throw new NotFoundError('Data', 'expected-id');
  }
  processData(data);
} catch (error) {
  if (error instanceof NotFoundError) {
    // Handle specific error
  }
  throw error;
}
```

## 5. Remove Duplication
Apply the DRY principle - extract repeated code into functions.

## 6. Consistent Naming
Ensure all names follow conventions:
- Variables/functions: camelCase
- Components/Classes: PascalCase
- Constants: UPPER_SNAKE_CASE

## 7. Standard Response Format (Backend)
Ensure API responses follow the standard:

```typescript
// Success
return c.json({ success: true, data: result });

// Error
return c.json({ success: false, error: { code: 'ERROR_CODE', message: 'Error message' } }, 400);
```

After refactoring, explain what was changed and why.
