---
description: Add a new service method with proper business logic structure
---

Add a new method to an existing service class in the backend or auth service. Follow these steps:

1. Ask the user:
   - Which service? (e.g., AircraftService, MissionService)
   - Method name and purpose
   - Input parameters
   - Expected return value

2. Add the method to the service class following these principles:
   - Keep parameters to 0-3 (use options object if more)
   - Use TypeScript types for all parameters and return values
   - Business logic belongs in the service, not the controller
   - Use transactions for multi-step database operations
   - Handle errors appropriately (throw custom errors)

3. Method structure:
   ```typescript
   async methodName(params: ParamsType): Promise<ReturnType> {
     // 1. Validation (if needed beyond Zod)
     // 2. Database operations
     // 3. Business logic
     // 4. Return result
   }
   ```

4. If the method involves multiple database operations, wrap in a transaction:
   ```typescript
   return this.db.transaction(async (tx) => {
     // Multiple operations here
   });
   ```

5. Add the corresponding controller method if this is a new endpoint

6. Update validators if needed

7. Document any assumptions or edge cases in comments
