# NexusAI Claude Setup

## Agents Added
- `fullstack-orchestrator`
- `frontend-design-architect`
- `nestjs-backend-engineer`
- `frontend-api-integrator`
- `qa-release-validator`

## Skills Added
- `multi-agent-delivery-flow`
- `frontend-to-nestjs-contract`
- `nest-api-build-checklist`
- `frontend-api-integration-checklist`
- `qa-release-gate`

## Recommended Run Order
1. Start with `fullstack-orchestrator`.
2. Enforce the 4-phase handoff flow.
3. Do not ship until QA gate passes.

## Best Practice
- Keep handoff artifacts in each task response.
- Use one source of truth for endpoint contracts.
- If backend contract changes, re-run integration + QA.
