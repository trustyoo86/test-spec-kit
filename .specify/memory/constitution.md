<!--
Sync Impact Report

Version change: N/A → 1.0.0
Modified principles: N/A (initial constitution)
Added sections: Core Principles, Engineering Standards, Development Workflow & Quality Gates, Governance
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ reviewed (no changes required)
  - .specify/templates/spec-template.md ✅ reviewed (no changes required)
  - .specify/templates/tasks-template.md ✅ reviewed (no changes required)
Follow-up TODOs:
  - TODO(RATIFICATION_DATE): Set official ratification date
-->

# Test Spec Kit Constitution

## Core Principles

### Code Quality: Simple, Readable, Maintainable
MUST enforce automated formatting and linting on every commit.
MUST structure code into small, focused modules with single responsibility.
MUST remove dead code and unused dependencies as part of PR hygiene.
MUST require at least one peer review for every non‑trivial change.
SHOULD prefer clear, straightforward implementations over cleverness.
SHOULD use static typing where available and practical.

### Testing Standards: Reliable and Automated
MUST include tests with every change touching executable logic.
MUST maintain >= 80% unit test coverage repository‑wide; critical paths at >= 90%.
MUST include contract and integration tests for public interfaces and key flows.
MUST run tests deterministically in CI; flaky tests quarantined and fixed within 24 hours.
SHOULD practice test‑first for critical paths (red‑green‑refactor encouraged).
SHOULD use a testing pyramid: unit > integration > e2e.

### User Experience Consistency: One Product, One Language
MUST use a shared design system/components and consistent naming conventions.
MUST meet accessibility WCAG 2.1 AA for all user‑facing features.
MUST provide consistent error/empty/loading states and navigation patterns.
SHOULD ensure responsive layouts and coherent behavior across supported devices.
SHOULD follow agreed copy guidelines, tone, and terminology.

### Performance Requirements: Fast by Default
Backend: p95 latency < 200 ms and p99 < 500 ms for primary endpoints under expected load.
Frontend: 60 fps interactions; initial load Time‑to‑Interactive < 2 s on a 3G‑fast profile.
Budgets: track size, CPU, memory; regressions > 5% require investigation before merge.
Observability: MUST define SLIs/SLOs and monitor them in CI/CD and production.

### Sustainability: Observability, Versioning, Simplicity
MUST emit structured logs and key metrics for critical operations.
MUST follow semantic versioning; document any breaking change with migrations.
SHOULD keep solutions minimal (YAGNI) and prefer deletion over abstraction when uncertain.

## Engineering Standards

Branching: trunk‑based or short‑lived feature branches; squash merges.
Code Style: formatter + linter enforced in CI; no warnings on main.
Dependencies: pin versions; remove unused; review licenses.
Security: secrets out of repo; dependency and SAST scans in CI; critical vulns block merges.
Documentation: update READMEs/quickstarts alongside code changes.

## Development Workflow & Quality Gates

Every PR MUST pass:
- Lint/format checks
- Unit + integration tests with coverage thresholds
- Performance budget checks (where applicable)
- Accessibility checks (for UI work)
- Reviewer approval (at least one)

Release process MUST include changelog updates and version bump per governance policy.

## Governance

This constitution supersedes ad‑hoc practices. Amendments require:
1) proposal PR describing change, rationale, and impact;
2) approval by code owners or designated leads;
3) version bump per semantic rules and migration plan where applicable.

Compliance: All PRs and reviews verify adherence. Non‑compliant changes cannot merge without explicit, time‑boxed exceptions documented in the plan/tasks.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): initial adoption date to be recorded | **Last Amended**: 2026-01-03
<!-- Example: Version: 2.1.1 | Ratified: 2025-06-13 | Last Amended: 2025-07-16 -->
