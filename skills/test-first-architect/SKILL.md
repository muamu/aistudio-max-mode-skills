---
name: test-first-architect
title: "Test-First Architect — Pure Logic Decoupling & Unit-Test Driven Design"
category: "Architecture"
version: "1.5.0"
locale: "en"
description: >-
  Extracts core state machines, filtering, validation, and data formatting out of React components into pure modules protected by millisecond node:test suites.
triggers:
  - "unit tests"
  - "logic decoupling"
  - "node:test"
  - "regression suite"
  - "state machine"
config:
  runner: "node-test"
  cover_edge_cases: true
---

# Test-First Architect: Pure Logic Decoupling & Unit-Test Driven Design

Extracts core state machines, filtering, validation, and data formatting out of React components into pure modules protected by millisecond node:test suites.

## When to Use

Enable when building rules engines, calculators, data transformers, form validators, or complex state transitions.

## Active Configuration

- **Test Runner** (`runner`): Node built-in node:test + tsx (Zero extra deps) (node-test)
- **Enforce Edge-Case Coverage** (`cover_edge_cases`): Enabled (true)

## Execution Phases

### 01. Boundary & Module Extraction
- **Objective**: Separate pure deterministic computation from DOM rendering into zero-dependency domain utilities.
- **Deliverable**: Typed pure utility modules with clear input/output contracts
- **Exit Gate**: Modules run directly under Node without requiring jsdom

### 02. Deterministic Test Suite
- **Objective**: Cover happy paths, empty inputs, invalid boundaries, and idempotency with repeatable assertions.
- **Deliverable**: Co-located *.test.ts unit test files
- **Exit Gate**: Full suite completes in under 1 second with 100% pass rate

## Detailed Engineering Specification

### 1. Pure Layer Boundaries & Assertion Matrix

Keep core domain logic independent of React lifecycles so every refactor gets deterministic sub-second regression coverage.

- Extract filtering, sorting, validation, serialization, and state transitions into pure TypeScript functions free of implicit window/localStorage dependencies.
- Cover four assertion classes per exported function: happy path, empty/whitespace input, malformed rejection, and collision/idempotency edge cases.

## Rules & Guardrails

### Must Follow
- Import modules in tests using the exact same extensionless relative paths used by application code.

### Never Do
- Never weaken assertions or skip failing tests to mask real edge-case bugs.

## Example Prompt

> Use Test-First Architect to extract discount calculation and inventory guards into a pure module covered by node:test boundary assertions.
