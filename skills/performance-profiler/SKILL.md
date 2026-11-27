---
name: performance-profiler
title: "Performance Profiler — Rendering Performance & Interaction Latency Budget"
category: "Verification & QA"
version: "1.1.8"
locale: "en"
description: >-
  Protects crisp responsiveness by keeping micro-interactions under 200ms, animating compositor-only properties (transform / opacity), and isolating high-frequency updates.
triggers:
  - "performance"
  - "frame rate"
  - "jank audit"
  - "compositor animation"
  - "latency budget"
config:
  interaction_budget_ms: 200
  compositor_only: true
---

# Performance Profiler: Rendering Performance & Interaction Latency Budget

Protects crisp responsiveness by keeping micro-interactions under 200ms, animating compositor-only properties (transform / opacity), and isolating high-frequency updates.

## When to Use

Enable when building dense data tables, interactive canvases, live dashboards, or diagnosing frame drops.

## Active Configuration

- **Interaction Latency Budget** (`interaction_budget_ms`): 200 ms
- **Compositor-Only Transitions** (`compositor_only`): Enabled (true)

## Execution Phases

### 01. Hot-Path Identification
- **Objective**: Locate layout-thrashing animations, unnecessary full-tree re-renders, and main-thread blockers.
- **Deliverable**: Bottleneck inventory and state-isolation plan
- **Exit Gate**: High-frequency updates are decoupled from static layout shells

### 02. Compositor Optimization & Verification
- **Objective**: Replace geometric transitions with transform/opacity and honor prefers-reduced-motion.
- **Deliverable**: Zero forced synchronous layouts during hover or scroll
- **Exit Gate**: Routine interactions settle within the configured millisecond budget

## Detailed Engineering Specification

### 1. Latency Budgets & Compositor-Only Motion

Keep routine interactions snappy under 200ms while preserving refined visual polish.

- Colocate high-frequency state (search keystrokes, pointer coords, animation refs) in leaf components or useRef to prevent whole-tree re-renders.
- Restrict transitions strictly to transform, opacity, and filter to eliminate layout thrashing.

## Rules & Guardrails

### Must Follow
- Animate only GPU compositor properties (transform, opacity, filter) on hover and scroll.

### Never Do
- Never call React setState at 60Hz inside a requestAnimationFrame loop.

## Example Prompt

> Apply Performance Profiler to optimize filtering and scrolling on a 1,000-row log table so input stays responsive under the 200ms budget.
