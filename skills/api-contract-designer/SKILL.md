---
name: api-contract-designer
title: "API Contract Designer — Full-Stack API Contracts & Async State Modeling"
category: "Architecture"
version: "1.2.4"
locale: "en"
description: >-
  Designs contract-first REST/JSON schemas, typed error responses, and explicit client async state machines (idle / loading / success / error) to prevent frontend-backend drift.
triggers:
  - "API design"
  - "REST contract"
  - "TypeScript types"
  - "error handling"
  - "state machine"
config:
  error_format: "rfc-7807"
  retry_limit: 2
---

# API Contract Designer: Full-Stack API Contracts & Async State Modeling

Designs contract-first REST/JSON schemas, typed error responses, and explicit client async state machines (idle / loading / success / error) to prevent frontend-backend drift.

## When to Use

Enable when creating full-stack endpoints, integrating external APIs, or modeling complex async retry flows.

## Active Configuration

- **Error Response Format** (`error_format`): RFC 7807 Problem Details (rfc-7807)
- **Idempotent Auto-Retry Limit** (`retry_limit`): 2 retries

## Execution Phases

### 01. Shared Types & Error Taxonomy
- **Objective**: Define request payloads, response envelopes, and structured error codes separating validation vs retryable failures.
- **Deliverable**: Single-source-of-truth TypeScript contract module
- **Exit Gate**: Client and server import the exact same contract definitions

### 02. Idempotency & Graceful Recovery
- **Objective**: Design idempotency keys, bounded retries, and user-facing retry controls for network failures.
- **Deliverable**: End-to-end request wrapper with loading and error recovery states
- **Exit Gate**: Transient failures recover cleanly without losing user form input

## Detailed Engineering Specification

### 1. Shared Contracts & Four-State Async Model

Eliminate client-server schema drift with a single TypeScript contract and explicit recoverable UI states.

- Share Request, Response, and typed Error definitions, separating 4xx validation errors from 5xx retryable transient failures.
- Model idle, loading, success, and error states explicitly while preserving user form inputs and offering a clear retry affordance.

## Rules & Guardrails

### Must Follow
- Model loading, success, empty, and error UI states explicitly for every async data fetch.

### Never Do
- Never swallow request exceptions with empty catch blocks that leave buttons silently unresponsive.

## Example Prompt

> Use API Contract Designer to specify an asynchronous batch-import polling API with shared TypeScript types and error recovery states.
