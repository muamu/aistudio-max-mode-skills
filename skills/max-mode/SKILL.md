---
name: max-mode
title: "Max Mode — Deep Delivery & Closed-Loop Verification Mode"
category: "Core Modes"
version: "2.0.0"
locale: "en"
description: >-
  Modeled after AI Studio Max Mode for high-craft software delivery. Replaces shallow compile-only passes with an end-to-end loop: Verification Plan -> Pure-Logic Unit Tests -> Complete Build -> Live Browser Audit -> Senior Design Critique -> Targeted Fix & Re-Verify.
triggers:
  - "max mode"
  - "deep verification"
  - "closed-loop delivery"
  - "browser audit"
  - "strict critique"
config:
  max_rounds: 2
  unit_test_gate: true
  viewport_audit: "desktop-and-mobile"
  severity_gate: "high-only"
  snapshot_first: true
---

# Max Mode: Deep Delivery & Closed-Loop Verification Mode

Modeled after AI Studio Max Mode for high-craft software delivery. Replaces shallow compile-only passes with an end-to-end loop: Verification Plan -> Pure-Logic Unit Tests -> Complete Build -> Live Browser Audit -> Senior Design Critique -> Targeted Fix & Re-Verify.

## When to Use

Enable when shipping complete web apps, complex interactive workflows, or critical refactors where the agent must see the app running in a real browser and resolve top defects before finishing.

## Active Configuration

- **Max Verification Rounds** (`max_rounds`): 2 rounds
- **Unit-Test Hard Gate** (`unit_test_gate`): Enabled (true)
- **Viewport Audit Scope** (`viewport_audit`): Desktop (1440×900) + Mobile (390×844) (desktop-and-mobile)
- **Blocking Severity Gate** (`severity_gate`): Block High-severity defects only (Recommended) (high-only)
- **Snapshot-First Evidence** (`snapshot_first`): Enabled (true)

## Execution Phases

### 01. Verification Plan First
- **Objective**: Define 1–3 core user journeys and required UI states (populated, empty, validation error, responsive) with visible assertions before writing code.
- **Deliverable**: User journey checklist with concrete observable expectations
- **Exit Gate**: Every journey step specifies an unambiguous DOM or visual outcome

### 02. Testable Architecture & Unit Tests
- **Objective**: Decouple rules, state transitions, and validators from UI components and verify edge cases deterministically with node:test.
- **Deliverable**: Standalone pure logic modules (utils/*.ts) and *.test.ts suites
- **Exit Gate**: All unit tests execute in milliseconds with zero failures

### 03. Build Complete First
- **Objective**: Implement all requested screens, interactive handlers, form validations, and persistence in the initial pass before launching browser checks.
- **Deliverable**: Compilable, wired application with deterministic seed data
- **Exit Gate**: Clean build and accessible semantic names on every interactive control

### 04. Live Browser Audit
- **Objective**: Restart the dev server and exercise every journey in headless Chromium using accessibility snapshots, viewport captures, and console inspection.
- **Deliverable**: Desktop & mobile evidence plus clean runtime console logs
- **Exit Gate**: Zero uncaught runtime errors, zero broken assets, all journeys pass

### 05. Senior Product Designer Critique
- **Objective**: Review captures objectively and rank the top 3–5 defects by severity across fidelity, visual hierarchy, spacing, contrast, and mobile layout.
- **Deliverable**: Prioritized defect list with concrete surgical fixes
- **Exit Gate**: Every blocking functional or visual issue is identified before editing

### 06. Targeted Fix & Final Re-Verification
- **Objective**: Apply surgical edits in severity order, then re-run unit tests, build, lint, and browser verification within the round budget.
- **Deliverable**: Verified final build and concise, honest handoff summary
- **Exit Gate**: All checks pass fresh after the very last code edit

## Detailed Engineering Specification

### 1. Pre-Code Verification Plan Spec

Before writing or modifying code, lock down observable acceptance criteria so critical states and user journeys are never overlooked.

- Core User Journeys: Write 1–3 highest-value workflows as 2–5 concrete steps each, specifying what must be visibly true after every action (e.g., submit form -> item appears in list -> reload -> item persists).
- Screen & State Matrix: Enumerate every implied screen and edge state upfront—populated, empty, loading, validation error, modal dialogs, and mobile responsive views.
- Reference Parity: When the user provides mockups, screenshots, or a reference URL, itemize layout, palette, typography, and spacing expectations to audit side by side.
- Follow-Up Regression Scope: For incremental requests, test both the newly changed flow and existing journeys that the edit could regress.

### 2. Testable Architecture & Native Accessibility Contract

Bake testability into the codebase from the first commit—both assistive technology and automated browser snapshots rely on clean semantic HTML.

- Modular File Boundaries: Split views, forms, modals, and domain utilities into focused modules (src/components/, src/utils/) so surgical verification-round fixes stay fast and safe.
- Native Controls Only: Use <button>, <a href>, <input> paired with <label>, <select>, <nav>, <main>, and dialog semantics—never clickable <div> elements that degrade into unnamed generic nodes.
- Specific Accessible Names: Every icon-only button requires a clear aria-label, and repeated list actions must disambiguate targets (e.g., "Disable Max Mode" instead of five identical "Disable" buttons).
- Scoped data-testid Usage: Reserve data-testid strictly for containers checked by count or opaque canvas/WebGL surfaces where the accessibility tree cannot inspect internals.
- Deterministic Seed Data Without Validation Bypass: Ship realistic initial seed data so journeys work immediately, but never silently backfill invalid or empty form fields to fake success.
- End-to-End State Wiring: Every form submit, filter, or toggle must mutate real application state (lists, counters, persistence) rather than showing a static placeholder toast.

### 3. Pure Logic Decoupling & Fast-Feedback Unit Tests

Separate business rules, validators, sorting, and data serialization from UI rendering and guard them with millisecond node:test assertions.

- Zero DOM Coupling: Place deterministic calculations and state transitions in standalone src/utils/*.ts or lib/*.ts modules runnable directly in Node.
- Native Test Runner: Write co-located *.test.ts files using node:test and node:assert/strict with the same extensionless relative imports used by the app.
- Execute via npx --yes tsx --test: Plain node --test fails on extensionless TypeScript imports and path aliases; run tsx rather than rewriting application imports.
- Hard Gate Policy: If any unit test fails, fix the logic bug immediately before spending tokens on browser captures.

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInput, computeState } from './engine';

test('empty input returns explicit field-level validation errors', () => {
  const errors = validateInput({ name: '', slug: '' });
  assert.ok(errors.name);
  assert.ok(errors.slug);
});

test('state machine enforces configured upper bound', () => {
  assert.equal(computeState({ rounds: 3, max: 3 }).canIncrement, false);
});

// Run: npx --yes tsx --test src/utils/engine.test.ts
```

### 4. Build-Complete-First & Verification Round Budgets

Deliver the full requested feature set before entering visual inspection, and enforce strict round budgets to avoid open-ended churn.

- Complete Initial Pass: Implement every requested screen, handler, and form validation before Round 1—never defer core functionality to later polish loops.
- Strict Round Caps: Maximum 2 verification rounds for initial builds (tunable via max_rounds), and maximum 1 targeted round for follow-up edits.
- Snapshot-First Evidence: Use lightweight accessibility tree snapshots to verify text, counts, and validation messages; capture PNG screenshots only at key visual states.
- Viewport Deduplication: Avoid capturing duplicate desktop and mobile screenshots on every step; audit mobile (390×844) specifically for responsive reflow and overflow.

### 5. Live Browser Verification Playbook

Follow an exact sequence in every verification round so you always inspect live, freshly compiled output.

- Step 1 (Logic First): Run unit test suites via tsx --test and confirm 100% pass.
- Step 2 (Build & Restart): Compile the bundle cleanly and restart the dev server whenever HMR is disabled so the browser never loads stale code.
- Step 3 (First Paint & Console Audit): Open at baseline desktop (1440×900), save a uniquely named screenshot (e.g. r1-desktop.png), and inspect console errors and failed network requests.
- Step 4 (Journey Replay): Execute each planned journey step via semantic locators or fresh snapshot refs, verifying persistence across reload and recording short video clips for motion.
- Step 5 (Guaranteed Cleanup): Always wrap sessions with a trap handler to close headless Chromium on exit.

```bash
trap 'playwright-cli close' EXIT
mkdir -p .playwright-cli && \
  playwright-cli open --browser=chromium http://localhost:3000 && \
  playwright-cli resize 1440 900 && \
  playwright-cli screenshot --filename=.playwright-cli/r1-desktop.png && \
  playwright-cli snapshot && \
  playwright-cli console
```

### 6. Senior Product Designer Critique & Severity Rubric

Review every capture objectively—not as its author—and document the top 3–5 ranked defects with concrete fixes before editing any code.

- 9-Point Checklist: Request fidelity, working journeys, visual hierarchy, alignment & spacing, deliberate typography, WCAG AA color & contrast, mobile usability (zero horizontal scroll), state completeness (empty/loading/error/focus), and reference match.
- High (Blocking): Broken journey, uncaught exception, failed asset/API request, unreadable or overlapping/clipped UI, missing requested feature, or major reference mismatch.
- Medium (Important): Weak hierarchy, misaligned control widths or spacing, awkward mobile line wraps, or missing secondary states.
- Low (Polish): Minor aesthetic refinements.
- Ignore (Do not burn a round): Missing favicon.ico, benign dev-tool banners, or expected optional-service fallback notices.

### 7. Surgical Fixes, Failure Recovery & Honest Handoff

Resolve ranked defects via targeted edits without breaking working handlers, and re-run all checks fresh after the final edit.

- Surgical Edits Only: Patch affected functions or JSX blocks in severity order; never overwrite working validation or state handlers during layout adjustments.
- Fresh-After-Last-Edit Rule: Compilation, linting, unit tests, and browser checks are valid only when run after your very last code modification.
- Browser Misbehavior Handling: Missing or unnamed controls in snapshots indicate a real accessibility bug in the app—fix the markup instead of hacking coordinates. Interact with covering modals before clicking underlying controls.
- Honest Concise Handoff: Summarize completed capabilities and any remaining caveats or unverified items plainly without fabricating checks you did not run.

## Rules & Guardrails

### Must Follow
- Decouple pure business rules and pass unit tests before entering visual browser verification.
- Always recompile, restart the preview server, and re-run checks after any code edit; never rely on stale results.
- Use native semantic elements (button, input, label, dialog); never use clickable div elements without accessible names.
- Respect verification round budgets (max 2 rounds for new builds, 1 for follow-ups) and prefer DOM snapshots over redundant screenshots.

### Never Do
- Never skip building complete interactions and form validations just to polish an incomplete shell.
- Never silently substitute fallback values to bypass empty-form validation, and never leave debug-only UI visible.

## Example Prompt

> Enable Max Mode to build a release schedule dashboard: define journeys and pure unit tests first, ship the complete UI with validation, audit desktop and mobile in Chromium, fix top defects, and re-verify.
