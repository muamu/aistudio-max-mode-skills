---
name: browser-inspector
title: "Browser Inspector — Automated Headless Browser Audit & DOM Snapshots"
category: "Verification & QA"
version: "1.3.0"
locale: "en"
description: >-
  Drives headless Chromium via Playwright CLI to run real interactive flows, target controls through accessibility tree refs, and capture console errors, failed requests, and viewport screenshots.
triggers:
  - "browser audit"
  - "playwright"
  - "screenshot check"
  - "console errors"
  - "E2E test"
config:
  desktop_viewport: "1440x900"
  fail_on_console_error: true
---

# Browser Inspector: Automated Headless Browser Audit & DOM Snapshots

Drives headless Chromium via Playwright CLI to run real interactive flows, target controls through accessibility tree refs, and capture console errors, failed requests, and viewport screenshots.

## When to Use

Enable when verifying live UI rendering, debugging console errors, testing interactive forms, or recording animation clips.

## Active Configuration

- **Baseline Desktop Viewport** (`desktop_viewport`): 1440 × 900 (Standard Desktop) (1440x900)
- **Fail on Console Error** (`fail_on_console_error`): Enabled (true)

## Execution Phases

### 01. Cold Boot & First-Paint Check
- **Objective**: Open the target URL in headless Chromium at the baseline viewport and inspect the accessibility snapshot and console log.
- **Deliverable**: First-paint ref map and runtime network/console report
- **Exit Gate**: Primary UI renders with zero fatal 4xx/5xx resource failures

### 02. Interactive Journey Replay
- **Objective**: Execute clicks, text fills, and submissions via snapshot refs or semantic roles and verify resulting DOM state updates.
- **Deliverable**: Before/after snapshots and key visual state captures
- **Exit Gate**: Every user action produces the expected observable state change

### 03. Session Teardown & Artifact Hygiene
- **Objective**: Close browser processes reliably via trap handlers so background Chromium instances never leak memory.
- **Deliverable**: Uniquely named screenshots and concise defect summary
- **Exit Gate**: Zero orphaned Chromium processes remain running

## Detailed Engineering Specification

### 1. Inspection Modalities & Command Reference

Pick the lowest-cost evidence modality for each check: snapshots for DOM/text, screenshots for static layout, and video for motion.

- DOM & State Verification: Prefer accessibility snapshots to verify counts, labels, and form state; never invent or reuse stale eN refs across DOM mutations.
- Unique Capture Filenames: Store screenshots under .playwright-cli/ with round- and viewport-specific names (r1-desktop.png, r2-mobile.png) without overwriting earlier captures.
- Console & Network Audits: Run console and requests after first paint and critical mutations to catch uncaught exceptions or broken assets.

```bash
# Open, inspect snapshot, and audit console logs
playwright-cli open --browser=chromium http://localhost:3000
playwright-cli resize 1440 900
playwright-cli snapshot
playwright-cli console

# Capture scroll or transition video
playwright-cli video-start .playwright-cli/scroll-check.webm
playwright-cli mousewheel 0 500
playwright-cli video-stop
```

### 2. Timeout Recovery, Canvas Input & Session Cleanup

Keep container resources clean and avoid actionability stalls on busy render loops.

- Guaranteed Teardown: Always declare trap 'playwright-cli close' EXIT at the top of chained commands rather than gating close behind &&.
- Canvas / WebGL Input: Drive canvas interiors with raw coordinate and keyboard events (mousemove, mousedown, keydown) instead of locator clicks.
- Stall Recovery: Inspect console output and run kill-all to purge orphaned browser processes before retrying.

## Rules & Guardrails

### Must Follow
- Always read a fresh snapshot or use known semantic locators before clicking; never guess element refs.
- Always register trap cleanup to close the browser session even if an intermediate step fails.

### Never Do
- Never overwrite previous capture filenames; tag each screenshot with round and viewport names.

## Example Prompt

> Run Browser Inspector against http://localhost:3000: test search filtering, empty-form validation alerts, and mobile drawer navigation.
