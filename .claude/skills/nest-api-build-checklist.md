---
name: nest-api-build-checklist
description: Implements NestJS APIs from a contract with validation, auth, error mapping, and testing checklist. Use after contract handoff.
---

# Nest API Build Checklist

## Build Steps
- Map contract to module/controller/service/dto/entity.
- Add request validation decorators.
- Enforce auth guards where required.
- Implement business logic and repository calls.
- Map all contract errors to HTTP exceptions.

## Verification
- Endpoint responds with exact response DTO shape.
- Invalid input returns stable validation errors.
- Auth failures return expected status and message.
- Pagination/filtering behavior matches contract.

## Output
Return `Backend Integration Notes`:
- endpoint list
- payload examples
- setup commands
- env vars
