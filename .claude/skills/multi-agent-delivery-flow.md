---
name: multi-agent-delivery-flow
description: Orchestrates project delivery through frontend design, NestJS backend, API integration, and QA with mandatory handoffs. Use for all medium/large full-stack tasks.
---

# Multi-Agent Delivery Flow

## Sequence
1. Frontend Design Agent
2. NestJS Backend Agent
3. Frontend API Integrator Agent
4. QA Agent

## Mandatory Handoffs
- After step 1: `API Contract Handoff`
- After step 2: `Backend Integration Notes`
- After step 3: `QA Handoff Report`
- After step 4: `Release Gate Report`

## Loop Rule
If QA fails, route fixes to the owning phase, then repeat QA.

## Completion Rule
Delivery is complete only when Release Gate is `Pass` or user accepts known risks explicitly.
