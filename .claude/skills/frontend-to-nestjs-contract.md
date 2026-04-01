---
name: frontend-to-nestjs-contract
description: Creates a strict API contract from frontend requirements and UI flows. Use when handing off frontend work to NestJS backend implementation.
---

# Frontend To NestJS Contract

## Purpose
Create a backend-ready contract with zero ambiguity.

## Contract Template
For each endpoint include:
- `Route`
- `Method`
- `Auth`
- `Request DTO` (field, type, required, validation)
- `Response DTO` (field, type, nullable)
- `Status Codes`
- `Error Cases` (code + message + trigger)
- `Pagination/Filtering` rules

## Rules
- No field names like `data` or `meta` unless defined.
- Include exact enum values and date formats.
- Include one request + one response example per endpoint.

## Output
Return a single section named `API Contract Handoff`.
