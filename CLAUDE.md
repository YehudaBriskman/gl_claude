# AI Working Guidelines

This repository is a reusable framework of personas, guidelines, commands, templates, and runtime configuration for working on any software project with AI agents.

To apply it to a project, set `project_name={your-project}` in the relevant files or pass it as a variable at load time.

## Directory Structure

```
.gl_claude/          — Persona and instruction files (loaded as context)
  agents/
    engineering/     — Backend, frontend, DevOps, mobile, AI, coordinator, approver agents
    product/         — Product management agents
  commands/          — Slash-command definitions (/api-endpoint, /component, etc.)
  guidelines/        — Coding standards (naming, function parameters, data transfer)
  templates/         — Code templates (controller, service, schema, component, etc.)

runtime/             — Execution configuration
  agents/            — Agent runtime configs (model, skills, persona references)
  pipelines/         — Multi-agent workflow definitions
  skills/            — Skill manifests (filesystem, git, docker)
  execution/         — Approval and logging policies
  git/               — Branch protection policy
  mcp/               — MCP server configs (filesystem, docker)
  scripts/           — run-pipeline.sh, approve.sh
  state/             — Active run state (active-run.json)
```

## How to Load Context

Load the relevant persona files from `.gl_claude/agents/` and the applicable guidelines from `.gl_claude/guidelines/`. Templates in `.gl_claude/templates/` are the canonical starting points for new files.

## Core Rules (Non-Negotiable)

- **Never use `any` type.** Use `unknown` and validate with Zod, or use a known schema. This is the most important rule.
- Follow the **controller → service → repository** layering pattern for all backend services.
- All data crossing service boundaries must follow `.gl_claude/guidelines/data-transfer-patterns.md`.
- All naming must follow `.gl_claude/guidelines/naming-conventions.md`.
- All function signatures must follow `.gl_claude/guidelines/function-parameters.md`.

## Available Agents

| Agent | Purpose |
|-------|---------|
| `dev` | Full-stack feature development |
| `dev-ai` | AI/ML feature development |
| `dev-mobile` | Mobile-first development |
| `devops` | Infrastructure and CI/CD |
| `refactor` | Code cleanup (no new features) |
| `reviewer` | Architecture and quality validation |
| `approver` | Policy enforcement before applying changes |
| `coordinator` | Orchestrates multi-agent pipelines |
| `product` | Product strategy and sprint planning (analysis only) |

## Running a Pipeline

```bash
# Start a pipeline
runtime/scripts/run-pipeline.sh feature-flow
runtime/scripts/run-pipeline.sh refactor-flow

# Approve a pending step
runtime/scripts/approve.sh
```
