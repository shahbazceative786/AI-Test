---
name: qa-release-gate
description: Runs release QA for integrated frontend-backend features and returns a pass/fail gate report. Use after integration.
---

# QA Release Gate

## Test Matrix
- Happy path for each updated user flow
- Invalid input and validation behavior
- API failure handling and retries
- Responsive behavior (mobile/tablet/desktop)
- Basic accessibility (focus order, labels, contrast)

## Severity Rules
- `Critical`: data loss/security/broken primary flow
- `Major`: core feature degraded or inconsistent
- `Minor`: cosmetic or low-impact issue

## Output Format
Return `Release Gate Report`:
- overall status: Pass/Fail
- findings by severity
- repro steps
- expected vs actual
- recommendation: Go/No-Go
