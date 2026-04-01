---
name: frontend-api-integration-checklist
description: Connects frontend components to backend APIs safely with loading, error, and empty states. Use after backend APIs are ready.
---

# Frontend API Integration Checklist

## Integration Steps
- Replace mocks/static data with API service calls.
- Add/align TypeScript request and response types.
- Handle loading, empty, error, and retry states.
- Ensure forms map correctly to backend DTO fields.
- Centralize API errors into user-friendly messages.

## UX Rules
- No blocking spinner without timeout/fallback.
- Keep previous data visible where appropriate.
- Preserve interaction responsiveness during fetches.

## Output
Return `QA Handoff Report`:
- changed routes/components
- scenarios to test
- known caveats
