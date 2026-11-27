---
name: release-checklist
title: "Release Checklist — Pre-Release Quality Gate & Rollback Readiness"
category: "Release & Ops"
version: "1.3.2"
locale: "en"
description: >-
  The final quality bar before shipping: coordinates TypeScript compilation, ESLint scanning, production bundle verification, and environment variable audits.
triggers:
  - "release check"
  - "build gate"
  - "lint"
  - "ship checklist"
  - "final audit"
config:
  zero_lint_warnings: true
  include_rollback_plan: false
---

# Release Checklist: Pre-Release Quality Gate & Rollback Readiness

The final quality bar before shipping: coordinates TypeScript compilation, ESLint scanning, production bundle verification, and environment variable audits.

## When to Use

Enable before merging to main, cutting a release, deploying to production, or wrapping up a milestone.

## Active Configuration

- **Require Zero Lint Warnings** (`zero_lint_warnings`): Enabled (true)
- **Include Rollback Checklist** (`include_rollback_plan`): Disabled (false)

## Execution Phases

### 01. Static Analysis & Build Gate
- **Objective**: Run compilation and linting together to guarantee zero missing imports, type mismatches, or syntax errors.
- **Deliverable**: Clean production build output and zero-error lint report
- **Exit Gate**: Both npm run build and npm run lint exit with code 0

### 02. Environment & Handoff Verification
- **Objective**: Audit .env.example completeness, startup scripts, and documented operational caveats.
- **Deliverable**: Reproducible launch checklist and concise release summary
- **Exit Gate**: No undocumented required environment variables or missing packages

## Detailed Engineering Specification

### 1. Final Parallel Ship Gate

Run production build and static linting together strictly after the final code change.

- Co-execute production compilation (npm run build) and linting (npm run lint) to catch undefined names, missing imports, and type mismatches.
- Verify package.json startup scripts, .env.example completeness, and documented caveats before handoff.

## Rules & Guardrails

### Must Follow
- Execute the final build and lint verification strictly after the very last code modification.

### Never Do
- Never declare a release ready while unresolved build warnings or missing dependencies remain.

## Example Prompt

> Run Release Checklist before handoff: verify build and lint together, check .env.example parity, and report any remaining blockers.
