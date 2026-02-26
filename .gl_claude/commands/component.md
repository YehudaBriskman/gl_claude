---
description: Generate a React component with TypeScript and proper structure
---

Create a new React component for the frontend. Follow these steps:

1. Ask the user:
   - Component name (e.g., "AircraftCard", "MissionForm")
   - Component type (page, feature component, or shared UI component)
   - Props needed

2. Determine the correct location:
   - Pages: `src/pages/{name}/`
   - Feature components: `src/components/features/{feature}/{name}.tsx`
   - Shared UI: `src/components/ui/{name}.tsx`

3. Create the component following project standards:
   - TypeScript interface for props
   - Props should be 0-3 parameters (or single props object)
   - Hooks first (useState, useQuery, etc.)
   - Event handlers next
   - Early returns for loading/error states
   - Main render last

4. Component structure:
   ```typescript
   // Imports (grouped: react, external, internal, types, styles)
   import { useState } from 'react';
   import { useQuery } from '@tanstack/react-query';

   // Types
   interface {ComponentName}Props {
     // Props definition
   }

   // Component
   export function {ComponentName}({ prop1, prop2 }: {ComponentName}Props) {
     // Implementation
   }
   ```

5. Use Tailwind CSS for styling

6. If it's a form component, use Zod for validation

7. Create a colocated test file if it's a complex component
