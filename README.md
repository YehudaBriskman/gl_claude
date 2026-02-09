# .claude Configuration

This directory contains project-specific configurations, agents, commands, templates, and guidelines for Claude Code development.

## Vision

Build software that is:
- **Generic**: Reusable components and patterns across services
- **Clean**: Self-documenting code with clear intent
- **Understandable**: Minimal complexity, maximum clarity
- **Consistent**: Same patterns for data transfer and structure across all services

## Core Principles

### 1. Function Parameters (CRITICAL)
**Functions should have 0-3 parameters. Use options object for 4+ parameters.**

This is the foundation of our code quality standards. See [guidelines/function-parameters.md](guidelines/function-parameters.md) for details.

### 2. Consistent Data Transfer
All services use standardized response formats and RESTful patterns. See [guidelines/data-transfer-patterns.md](guidelines/data-transfer-patterns.md).

### 3. Clear Naming
Names should reveal intent without comments. See [guidelines/naming-conventions.md](guidelines/naming-conventions.md).

## Directory Structure

```
.claude/
├── README.md                          # This file
├── CLAUDE.md                          # Main project conventions
├── settings.local.json                # Claude Code permissions
├── agents/                            # Specialized agent configurations
│   ├── engineering/                   # Development agents
│   │   ├── frontend-developer.md      # React, TypeScript, Vite
│   │   ├── backend-architect.md       # Node.js, Hono, Drizzle ORM
│   │   ├── devops-automator.md        # Docker, Tilt, CI/CD
│   │   ├── ai-engineer.md             # Python, FastAPI, algorithms
│   │   ├── mobile-app-builder.md      # Mobile-first, PWA
│   │   └── rapid-prototyper.md        # MVPs, proof of concepts
│   └── product/                       # Product management agents
│       ├── sprint-prioritizer.md      # Feature prioritization
│       ├── trend-researcher.md        # Market research
│       └── feedback-synthesizer.md    # User feedback analysis
├── commands/                          # Custom slash commands
│   ├── api-endpoint.md                # Generate new API endpoint
│   ├── db-migration.md                # Create database migration
│   ├── component.md                   # Generate React component
│   ├── service-method.md              # Add service method
│   ├── review-code.md                 # Code review checklist
│   └── refactor.md                    # Refactor to standards
├── templates/                         # Code templates
│   ├── controller.template.ts         # Backend controller
│   ├── service.template.ts            # Service layer
│   ├── validator.template.ts          # Zod validators
│   ├── react-component.template.tsx   # React component
│   ├── drizzle-schema.template.ts     # Database schema
│   └── api-client.template.ts         # Frontend API client
└── guidelines/                        # Detailed coding standards
    ├── function-parameters.md         # 0-3 parameters rule
    ├── naming-conventions.md          # Naming standards
    └── data-transfer-patterns.md      # API response formats
```

## How to Use

### 1. Read CLAUDE.md First
Start with [CLAUDE.md](CLAUDE.md) to understand:
- Project structure and architecture
- Development principles
- Quality standards
- Common workflows

### 2. Use Specialized Agents
When working on specific tasks, reference the appropriate agent:

```bash
# Working on React components?
→ Read agents/engineering/frontend-developer.md

# Building API endpoints?
→ Read agents/engineering/backend-architect.md

# Optimizing infrastructure?
→ Read agents/engineering/devops-automator.md

# Prioritizing features?
→ Read agents/product/sprint-prioritizer.md
```

### 3. Run Custom Commands
Use slash commands for common operations:

```
/api-endpoint     # Generate new API endpoint
/db-migration     # Create database migration
/component        # Generate React component
/service-method   # Add service method
/review-code      # Review code against standards
/refactor         # Refactor code to standards
```

### 4. Use Templates
When creating new files, start with templates:

```bash
# Backend
templates/controller.template.ts
templates/service.template.ts
templates/validator.template.ts
templates/drizzle-schema.template.ts

# Frontend
templates/react-component.template.tsx
templates/api-client.template.ts
```

Replace `{{RESOURCE}}` with your resource name (e.g., `Aircraft`, `Mission`).

### 5. Reference Guidelines
For detailed standards, check guidelines:

```bash
# How many parameters should my function have?
→ guidelines/function-parameters.md

# How should I name this variable/function/class?
→ guidelines/naming-conventions.md

# What should my API response look like?
→ guidelines/data-transfer-patterns.md
```

## Quick Reference

### Function Parameters
```typescript
// ✅ GOOD: 0-3 parameters
function getUser(id: string) {}
function updateStatus(id: string, status: Status, reason?: string) {}

// ✅ GOOD: 4+ parameters use options object
interface CreateMissionOptions {
  name: string;
  aircraftId: string;
  startDate: Date;
  endDate: Date;
  priority: number;
}
function createMission(options: CreateMissionOptions) {}

// ❌ BAD: Too many parameters
function createMission(name: string, aircraftId: string, start: Date, end: Date, priority: number) {}
```

### API Responses
```typescript
// ✅ Success
{
  "success": true,
  "data": { /* resource */ }
}

// ✅ Error
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Resource not found"
  }
}

// ❌ BAD: Raw response
{ id: "123", name: "..." }
```

### Naming Conventions
```typescript
// Variables & Functions: camelCase
const userName = 'John';
function getUserById(id: string) {}

// Classes & Interfaces: PascalCase
class AircraftService {}
interface MissionData {}

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'http://localhost:3001';

// Files: kebab-case
aircraft-service.ts
mission-controller.ts
```

## Adding New Content

### Adding a New Agent
1. Create `agents/{category}/{agent-name}.md`
2. Follow existing agent structure
3. Include: Responsibilities, Tech Stack, Coding Standards, Checklist

### Adding a New Command
1. Create `commands/{command-name}.md`
2. Add description in frontmatter
3. Provide step-by-step instructions

### Adding a New Template
1. Create `templates/{template-name}.template.{ts|tsx|py}`
2. Use `{{PLACEHOLDER}}` syntax for replaceable parts
3. Include comments explaining structure

### Adding a New Guideline
1. Create `guidelines/{guideline-name}.md`
2. Explain the rule and rationale
3. Provide good/bad examples
4. Include checklist

## Maintenance

### Keep It Updated
When project patterns evolve:
- Update relevant guidelines
- Modify templates to reflect new standards
- Update agent instructions
- Keep CLAUDE.md in sync with root CLAUDE.md

### Review Regularly
- Quarterly: Review and update agents
- After major changes: Update templates and guidelines
- When onboarding: Ensure documentation is clear

## Benefits

### For Developers
- **Faster onboarding**: Clear standards and examples
- **Consistent code**: Templates and guidelines ensure uniformity
- **Better decisions**: Agents guide architecture choices
- **Quick automation**: Commands speed up repetitive tasks

### For the Project
- **Maintainability**: Consistent patterns make code easier to understand
- **Quality**: Standards prevent common mistakes
- **Scalability**: Generic, reusable components
- **Knowledge retention**: Documentation captures team knowledge

## Philosophy

> "Code is read more often than it is written."
> - Make it easy to read
> - Make it easy to understand
> - Make it easy to change

Our .claude configuration embodies this philosophy by:
1. **Enforcing simplicity**: 0-3 parameter rule, clear naming
2. **Promoting consistency**: Templates, standards, patterns
3. **Enabling reuse**: Generic components, shared types
4. **Documenting intent**: Guidelines, examples, checklists

## Questions?

- Check `CLAUDE.md` for project overview
- Review `guidelines/` for specific standards
- Look at `templates/` for code examples
- Reference `agents/` for domain-specific guidance

## Contributing

When you discover a useful pattern or standard:
1. Document it in the appropriate guideline
2. Create a template if applicable
3. Update relevant agents
4. Share with the team

Remember: **The best documentation is the one that's actually used.**

Keep it practical, keep it updated, keep it useful.
