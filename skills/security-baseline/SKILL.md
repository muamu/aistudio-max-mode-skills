---
name: security-baseline
title: "Security Baseline — Secure-by-Default Coding & Access Boundary Audit"
category: "Security"
version: "1.4.1"
locale: "en"
description: >-
  Enforces baseline application security: keep secrets in server env vars, validate and parameterize all inputs, avoid raw HTML injection, and verify auth/ownership server-side.
triggers:
  - "security audit"
  - "access control"
  - "SQL injection"
  - "secrets hygiene"
  - "XSS prevention"
config:
  audit_level: "strict"
  enforce_server_auth: true
---

# Security Baseline: Secure-by-Default Coding & Access Boundary Audit

Enforces baseline application security: keep secrets in server env vars, validate and parameterize all inputs, avoid raw HTML injection, and verify auth/ownership server-side.

## When to Use

Enable whenever adding backend API routes, authentication, database queries, payment flows, or untrusted content rendering.

## Active Configuration

- **Audit Strictness** (`audit_level`): Strict Mode (Includes rate limiting & least-privilege audit) (strict)
- **Enforce Server-Side Auth Checks** (`enforce_server_auth`): Enabled (true)

## Execution Phases

### 01. Credential & Env Hygiene
- **Objective**: Verify all API keys, DB strings, and OAuth secrets stay strictly in server-side environment variables.
- **Deliverable**: Sanitized .env.example and secret boundary checklist
- **Exit Gate**: Zero hardcoded tokens, private keys, or client-leaked credentials

### 02. Input Validation & Safe Output
- **Objective**: Enforce allowlist schema validation, parameterized queries, and framework-escaped rendering.
- **Deliverable**: Validated input layer and XSS/injection audit log
- **Exit Gate**: Zero string-interpolated SQL and zero unsanitized dangerouslySetInnerHTML

## Detailed Engineering Specification

### 1. Four Non-Negotiable Security Baselines

Enforce secure-by-default invariants across every API route, storage layer, and untrusted input boundary.

- Credential Isolation: Never hardcode API keys, database URLs, or OAuth secrets; keep private secrets strictly in server-side process.env with sanitized placeholders in .env.example.
- Input Validation & Parameterized Queries: Validate all external payloads against explicit schemas and bind query parameters strictly.
- Safe Output Encoding: Rely on framework text bindings; never inject untrusted strings into raw HTML sinks or unvalidated javascript: URLs.
- Server-Side Auth & Ownership: Verify authenticated identity and resource ownership server-side for every private read or mutation.

## Rules & Guardrails

### Must Follow
- Verify session identity and resource ownership independently on the server for every private mutation.

### Never Do
- Never trust client-supplied userId or role fields as authoritative authorization claims.

## Example Prompt

> Audit all /api endpoints and form handlers with Security Baseline to eliminate authorization gaps, unvalidated payloads, and sensitive error leaks.
