---
description: Generate a new API endpoint with controller, service, route, and validator
---

Create a new API endpoint for the backend service. Follow these steps:

1. Ask the user for:
   - Resource name (e.g., "mission", "component")
   - HTTP method (GET, POST, PATCH, DELETE)
   - Endpoint path (e.g., "/api/missions")
   - Request/response schemas

2. Create the following files in the backend service:
   - Controller in `src/server/controllers/{resource}.controller.ts`
   - Service in `src/server/services/{resource}.service.ts`
   - Validator in `src/server/validators/{resource}.validators.ts`
   - Route in `src/server/routes/{resource}.routes.ts`

3. Follow the project's coding standards:
   - Controller should be thin (just handle HTTP)
   - Service contains business logic
   - Use Zod for validation
   - Return standardized responses (SuccessResponse/ErrorResponse)
   - Functions should have 0-3 parameters

4. Update the route index to include the new route

5. Show the user how to test the endpoint with curl or similar tool
