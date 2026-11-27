import type { Skill } from '../types/skill';
import type { Locale } from '../i18n/messages';
import { getSkillSpecSections } from './skillSpecs';

export interface SkillTranslation {
  subtitle: string;
  summary: string;
  whenToUse: string;
  triggers: string[];
  phases: Record<
    string,
    { title: string; objective: string; deliverable: string; gate: string }
  >;
  rules: Record<string, string>;
  params: Record<
    string,
    {
      label: string;
      description: string;
      unit?: string;
      options?: Record<string, string>;
    }
  >;
  examplePrompt: string;
}

export const DEFAULT_SKILLS_EN: Record<string, SkillTranslation> = {
  'max-mode': {
    subtitle: 'Deep Delivery & Closed-Loop Verification Mode',
    summary:
      'Modeled after AI Studio Max Mode for high-craft software delivery. Replaces shallow compile-only passes with an end-to-end loop: Verification Plan -> Pure-Logic Unit Tests -> Complete Build -> Live Browser Audit -> Senior Design Critique -> Targeted Fix & Re-Verify.',
    whenToUse:
      'Enable when shipping complete web apps, complex interactive workflows, or critical refactors where the agent must see the app running in a real browser and resolve top defects before finishing.',
    triggers: [
      'max mode',
      'deep verification',
      'closed-loop delivery',
      'browser audit',
      'strict critique',
    ],
    phases: {
      'mm-1': {
        title: 'Verification Plan First',
        objective:
          'Define 1–3 core user journeys and required UI states (populated, empty, validation error, responsive) with visible assertions before writing code.',
        deliverable: 'User journey checklist with concrete observable expectations',
        gate: 'Every journey step specifies an unambiguous DOM or visual outcome',
      },
      'mm-2': {
        title: 'Testable Architecture & Unit Tests',
        objective:
          'Decouple rules, state transitions, and validators from UI components and verify edge cases deterministically with node:test.',
        deliverable: 'Standalone pure logic modules (utils/*.ts) and *.test.ts suites',
        gate: 'All unit tests execute in milliseconds with zero failures',
      },
      'mm-3': {
        title: 'Build Complete First',
        objective:
          'Implement all requested screens, interactive handlers, form validations, and persistence in the initial pass before launching browser checks.',
        deliverable: 'Compilable, wired application with deterministic seed data',
        gate: 'Clean build and accessible semantic names on every interactive control',
      },
      'mm-4': {
        title: 'Live Browser Audit',
        objective:
          'Restart the dev server and exercise every journey in headless Chromium using accessibility snapshots, viewport captures, and console inspection.',
        deliverable: 'Desktop & mobile evidence plus clean runtime console logs',
        gate: 'Zero uncaught runtime errors, zero broken assets, all journeys pass',
      },
      'mm-5': {
        title: 'Senior Product Designer Critique',
        objective:
          'Review captures objectively and rank the top 3–5 defects by severity across fidelity, visual hierarchy, spacing, contrast, and mobile layout.',
        deliverable: 'Prioritized defect list with concrete surgical fixes',
        gate: 'Every blocking functional or visual issue is identified before editing',
      },
      'mm-6': {
        title: 'Targeted Fix & Final Re-Verification',
        objective:
          'Apply surgical edits in severity order, then re-run unit tests, build, lint, and browser verification within the round budget.',
        deliverable: 'Verified final build and concise, honest handoff summary',
        gate: 'All checks pass fresh after the very last code edit',
      },
    },
    rules: {
      'mm-r1':
        'Decouple pure business rules and pass unit tests before entering visual browser verification.',
      'mm-r2':
        'Always recompile, restart the preview server, and re-run checks after any code edit; never rely on stale results.',
      'mm-r3':
        'Use native semantic elements (button, input, label, dialog); never use clickable div elements without accessible names.',
      'mm-r4':
        'Respect verification round budgets (max 2 rounds for new builds, 1 for follow-ups) and prefer DOM snapshots over redundant screenshots.',
      'mm-r5':
        'Never skip building complete interactions and form validations just to polish an incomplete shell.',
      'mm-r6':
        'Never silently substitute fallback values to bypass empty-form validation, and never leave debug-only UI visible.',
    },
    params: {
      max_rounds: {
        label: 'Max Verification Rounds',
        description:
          'Caps the audit -> critique -> fix -> re-verify loop to balance quality and latency.',
        unit: 'rounds',
      },
      unit_test_gate: {
        label: 'Unit-Test Hard Gate',
        description:
          'Require pure state and validation modules to pass node:test before launching browser checks.',
      },
      viewport_audit: {
        label: 'Viewport Audit Scope',
        description: 'Choose which device viewports are audited during browser inspection.',
        options: {
          'desktop-and-mobile': 'Desktop (1440×900) + Mobile (390×844)',
          'desktop-only': 'Desktop Only (1440×900)',
          'responsive-matrix': 'Full Matrix (Desktop / Tablet / Mobile)',
        },
      },
      severity_gate: {
        label: 'Blocking Severity Gate',
        description: 'Determines which defect severities must be fixed before finishing.',
        options: {
          'high-only': 'Block High-severity defects only (Recommended)',
          'high-and-medium': 'Block High + Medium defects (Strict)',
        },
      },
      snapshot_first: {
        label: 'Snapshot-First Evidence',
        description:
          'Verify text, counts, and form state with lightweight accessibility snapshots; reserve screenshots for visual states.',
      },
    },
    examplePrompt:
      'Enable Max Mode to build a release schedule dashboard: define journeys and pure unit tests first, ship the complete UI with validation, audit desktop and mobile in Chromium, fix top defects, and re-verify.',
  },
  'frontend-craft': {
    subtitle: 'Anti-Slop Visual Architecture & Typography Constitution',
    summary:
      'Eliminates generic AI-template aesthetics through 60-30-10 color discipline, zero-pill metadata, intentional typography with tabular figures, and crisp single-elevation surfaces.',
    whenToUse:
      'Enable when designing or restyling SaaS dashboards, web apps, creative portfolios, or developer workspaces.',
    triggers: ['frontend design', 'UI polish', 'design system', 'typography & color'],
    phases: {
      'fc-1': {
        title: 'Palette & Elevation Budget',
        objective:
          'Establish 60% neutral canvas, 30% structural surfaces, and 10% accent intent with WCAG AA text contrast.',
        deliverable: 'Cohesive semantic palette and single-elevation surface map',
        gate: 'Zero garish neon gradients or nested card-within-card clutter',
      },
      'fc-2': {
        title: 'Typography & Zero-Pill Metadata',
        objective:
          'Pair a deliberate display font with a readable body face and render static metadata as unboxed text separated by middots.',
        deliverable: 'Type hierarchy with tabular-nums and balanced headings',
        gate: 'All navigation links and buttons stay single-line without wrapping',
      },
      'fc-3': {
        title: 'State Completeness & Responsiveness',
        objective:
          'Provide populated, empty, loading, and error states plus focus-visible rings and >= 44px mobile touch targets.',
        deliverable: 'Responsive UI components verified at desktop and mobile widths',
        gate: 'Zero horizontal overflow or clipped labels at 1440px and 390px',
      },
    },
    rules: {
      'fc-r1':
        'Render static categories, dates, and version tags as clean unboxed text with subtle "·" separators.',
      'fc-r2':
        'Apply tabular-nums or monospace numerals to all counters, tables, and metric rows.',
      'fc-r3':
        'Never add decorative pulsing green dots or mechanical "//" code-comment prefixes to headings.',
      'fc-r4':
        'Never use thick left accent stripes (border-l-4) or nest rounded bordered cards inside larger cards.',
    },
    params: {
      palette_mode: {
        label: 'Surface Palette Strategy',
        description: 'Select the default light/dark surface pairing for the workspace.',
        options: {
          'crisp-light': 'Crisp Neutral Light (Cool slate canvas)',
          'slate-dark': 'Deep Slate Dark (Optical weight compensation)',
          'dual-theme': 'Dual Light/Dark Toggle (Paired surface tokens)',
        },
      },
      zero_pill_metadata: {
        label: 'Strict Zero-Pill Metadata',
        description:
          'Render static labels, versions, and timestamps as plain text instead of rounded pill badges.',
      },
      motion_budget_ms: {
        label: 'Micro-Interaction Budget',
        description: 'Maximum transition duration for hover, toggle, and popover feedback.',
        unit: 'ms',
      },
    },
    examplePrompt:
      'Apply Frontend Craft to refine the current dashboard: strip static pill clutter and nested cards, and align spacing with 1px hairline dividers and tabular numerals.',
  },
  'browser-inspector': {
    subtitle: 'Automated Headless Browser Audit & DOM Snapshots',
    summary:
      'Drives headless Chromium via Playwright CLI to run real interactive flows, target controls through accessibility tree refs, and capture console errors, failed requests, and viewport screenshots.',
    whenToUse:
      'Enable when verifying live UI rendering, debugging console errors, testing interactive forms, or recording animation clips.',
    triggers: ['browser audit', 'playwright', 'screenshot check', 'console errors', 'E2E test'],
    phases: {
      'bi-1': {
        title: 'Cold Boot & First-Paint Check',
        objective:
          'Open the target URL in headless Chromium at the baseline viewport and inspect the accessibility snapshot and console log.',
        deliverable: 'First-paint ref map and runtime network/console report',
        gate: 'Primary UI renders with zero fatal 4xx/5xx resource failures',
      },
      'bi-2': {
        title: 'Interactive Journey Replay',
        objective:
          'Execute clicks, text fills, and submissions via snapshot refs or semantic roles and verify resulting DOM state updates.',
        deliverable: 'Before/after snapshots and key visual state captures',
        gate: 'Every user action produces the expected observable state change',
      },
      'bi-3': {
        title: 'Session Teardown & Artifact Hygiene',
        objective:
          'Close browser processes reliably via trap handlers so background Chromium instances never leak memory.',
        deliverable: 'Uniquely named screenshots and concise defect summary',
        gate: 'Zero orphaned Chromium processes remain running',
      },
    },
    rules: {
      'bi-r1':
        'Always read a fresh snapshot or use known semantic locators before clicking; never guess element refs.',
      'bi-r2':
        'Always register trap cleanup to close the browser session even if an intermediate step fails.',
      'bi-r3':
        'Never overwrite previous capture filenames; tag each screenshot with round and viewport names.',
    },
    params: {
      desktop_viewport: {
        label: 'Baseline Desktop Viewport',
        description: 'Standard desktop window dimensions used for first-paint inspection.',
        options: {
          '1440x900': '1440 × 900 (Standard Desktop)',
          '1280x800': '1280 × 800 (Laptop Viewport)',
        },
      },
      fail_on_console_error: {
        label: 'Fail on Console Error',
        description:
          'Treat uncaught JS exceptions or React runtime warnings as blocking High-severity issues.',
      },
    },
    examplePrompt:
      'Run Browser Inspector against http://localhost:3000: test search filtering, empty-form validation alerts, and mobile drawer navigation.',
  },
  'test-first-architect': {
    subtitle: 'Pure Logic Decoupling & Unit-Test Driven Design',
    summary:
      'Extracts core state machines, filtering, validation, and data formatting out of React components into pure modules protected by millisecond node:test suites.',
    whenToUse:
      'Enable when building rules engines, calculators, data transformers, form validators, or complex state transitions.',
    triggers: ['unit tests', 'logic decoupling', 'node:test', 'regression suite', 'state machine'],
    phases: {
      'tf-1': {
        title: 'Boundary & Module Extraction',
        objective:
          'Separate pure deterministic computation from DOM rendering into zero-dependency domain utilities.',
        deliverable: 'Typed pure utility modules with clear input/output contracts',
        gate: 'Modules run directly under Node without requiring jsdom',
      },
      'tf-2': {
        title: 'Deterministic Test Suite',
        objective:
          'Cover happy paths, empty inputs, invalid boundaries, and idempotency with repeatable assertions.',
        deliverable: 'Co-located *.test.ts unit test files',
        gate: 'Full suite completes in under 1 second with 100% pass rate',
      },
    },
    rules: {
      'tf-r1':
        'Import modules in tests using the exact same extensionless relative paths used by application code.',
      'tf-r2':
        'Never weaken assertions or skip failing tests to mask real edge-case bugs.',
    },
    params: {
      runner: {
        label: 'Test Runner',
        description: 'Default local execution runtime for fast unit test feedback.',
        options: {
          'node-test': 'Node built-in node:test + tsx (Zero extra deps)',
          vitest: 'Vitest (For large suites)',
        },
      },
      cover_edge_cases: {
        label: 'Enforce Edge-Case Coverage',
        description:
          'Require at least one empty or invalid input assertion for every exported function.',
      },
    },
    examplePrompt:
      'Use Test-First Architect to extract discount calculation and inventory guards into a pure module covered by node:test boundary assertions.',
  },
  'security-baseline': {
    subtitle: 'Secure-by-Default Coding & Access Boundary Audit',
    summary:
      'Enforces baseline application security: keep secrets in server env vars, validate and parameterize all inputs, avoid raw HTML injection, and verify auth/ownership server-side.',
    whenToUse:
      'Enable whenever adding backend API routes, authentication, database queries, payment flows, or untrusted content rendering.',
    triggers: ['security audit', 'access control', 'SQL injection', 'secrets hygiene', 'XSS prevention'],
    phases: {
      'sb-1': {
        title: 'Credential & Env Hygiene',
        objective:
          'Verify all API keys, DB strings, and OAuth secrets stay strictly in server-side environment variables.',
        deliverable: 'Sanitized .env.example and secret boundary checklist',
        gate: 'Zero hardcoded tokens, private keys, or client-leaked credentials',
      },
      'sb-2': {
        title: 'Input Validation & Safe Output',
        objective:
          'Enforce allowlist schema validation, parameterized queries, and framework-escaped rendering.',
        deliverable: 'Validated input layer and XSS/injection audit log',
        gate: 'Zero string-interpolated SQL and zero unsanitized dangerouslySetInnerHTML',
      },
    },
    rules: {
      'sb-r1':
        'Verify session identity and resource ownership independently on the server for every private mutation.',
      'sb-r2':
        'Never trust client-supplied userId or role fields as authoritative authorization claims.',
    },
    params: {
      audit_level: {
        label: 'Audit Strictness',
        description: 'Controls the depth of input validation and access-control checks.',
        options: {
          standard: 'Standard Baseline (Core OWASP Top 10)',
          strict: 'Strict Mode (Includes rate limiting & least-privilege audit)',
        },
      },
      enforce_server_auth: {
        label: 'Enforce Server-Side Auth Checks',
        description: 'Require explicit authentication middleware on all state-mutating routes.',
      },
    },
    examplePrompt:
      'Audit all /api endpoints and form handlers with Security Baseline to eliminate authorization gaps, unvalidated payloads, and sensitive error leaks.',
  },
  'api-contract-designer': {
    subtitle: 'Full-Stack API Contracts & Async State Modeling',
    summary:
      'Designs contract-first REST/JSON schemas, typed error responses, and explicit client async state machines (idle / loading / success / error) to prevent frontend-backend drift.',
    whenToUse:
      'Enable when creating full-stack endpoints, integrating external APIs, or modeling complex async retry flows.',
    triggers: ['API design', 'REST contract', 'TypeScript types', 'error handling', 'state machine'],
    phases: {
      'ac-1': {
        title: 'Shared Types & Error Taxonomy',
        objective:
          'Define request payloads, response envelopes, and structured error codes separating validation vs retryable failures.',
        deliverable: 'Single-source-of-truth TypeScript contract module',
        gate: 'Client and server import the exact same contract definitions',
      },
      'ac-2': {
        title: 'Idempotency & Graceful Recovery',
        objective:
          'Design idempotency keys, bounded retries, and user-facing retry controls for network failures.',
        deliverable: 'End-to-end request wrapper with loading and error recovery states',
        gate: 'Transient failures recover cleanly without losing user form input',
      },
    },
    rules: {
      'ac-r1':
        'Model loading, success, empty, and error UI states explicitly for every async data fetch.',
      'ac-r2':
        'Never swallow request exceptions with empty catch blocks that leave buttons silently unresponsive.',
    },
    params: {
      error_format: {
        label: 'Error Response Format',
        description: 'Unified error payload structure returned by backend routes.',
        options: {
          'rfc-7807': 'RFC 7807 Problem Details',
          envelope: 'Standard Envelope ({ code, message, details })',
        },
      },
      retry_limit: {
        label: 'Idempotent Auto-Retry Limit',
        description: 'Applies strictly to GET requests or mutations carrying an idempotency key.',
        unit: 'retries',
      },
    },
    examplePrompt:
      'Use API Contract Designer to specify an asynchronous batch-import polling API with shared TypeScript types and error recovery states.',
  },
  'performance-profiler': {
    subtitle: 'Rendering Performance & Interaction Latency Budget',
    summary:
      'Protects crisp responsiveness by keeping micro-interactions under 200ms, animating compositor-only properties (transform / opacity), and isolating high-frequency updates.',
    whenToUse:
      'Enable when building dense data tables, interactive canvases, live dashboards, or diagnosing frame drops.',
    triggers: ['performance', 'frame rate', 'jank audit', 'compositor animation', 'latency budget'],
    phases: {
      'pp-1': {
        title: 'Hot-Path Identification',
        objective:
          'Locate layout-thrashing animations, unnecessary full-tree re-renders, and main-thread blockers.',
        deliverable: 'Bottleneck inventory and state-isolation plan',
        gate: 'High-frequency updates are decoupled from static layout shells',
      },
      'pp-2': {
        title: 'Compositor Optimization & Verification',
        objective:
          'Replace geometric transitions with transform/opacity and honor prefers-reduced-motion.',
        deliverable: 'Zero forced synchronous layouts during hover or scroll',
        gate: 'Routine interactions settle within the configured millisecond budget',
      },
    },
    rules: {
      'pp-r1':
        'Animate only GPU compositor properties (transform, opacity, filter) on hover and scroll.',
      'pp-r2':
        'Never call React setState at 60Hz inside a requestAnimationFrame loop.',
    },
    params: {
      interaction_budget_ms: {
        label: 'Interaction Latency Budget',
        description: 'Target response ceiling for button clicks, tab switches, and client filtering.',
        unit: 'ms',
      },
      compositor_only: {
        label: 'Compositor-Only Transitions',
        description: 'Disallow animating width, height, top, left, or margin layout geometry.',
      },
    },
    examplePrompt:
      'Apply Performance Profiler to optimize filtering and scrolling on a 1,000-row log table so input stays responsive under the 200ms budget.',
  },
  'release-checklist': {
    subtitle: 'Pre-Release Quality Gate & Rollback Readiness',
    summary:
      'The final quality bar before shipping: coordinates TypeScript compilation, ESLint scanning, production bundle verification, and environment variable audits.',
    whenToUse:
      'Enable before merging to main, cutting a release, deploying to production, or wrapping up a milestone.',
    triggers: ['release check', 'build gate', 'lint', 'ship checklist', 'final audit'],
    phases: {
      'rc-1': {
        title: 'Static Analysis & Build Gate',
        objective:
          'Run compilation and linting together to guarantee zero missing imports, type mismatches, or syntax errors.',
        deliverable: 'Clean production build output and zero-error lint report',
        gate: 'Both npm run build and npm run lint exit with code 0',
      },
      'rc-2': {
        title: 'Environment & Handoff Verification',
        objective:
          'Audit .env.example completeness, startup scripts, and documented operational caveats.',
        deliverable: 'Reproducible launch checklist and concise release summary',
        gate: 'No undocumented required environment variables or missing packages',
      },
    },
    rules: {
      'rc-r1':
        'Execute the final build and lint verification strictly after the very last code modification.',
      'rc-r2':
        'Never declare a release ready while unresolved build warnings or missing dependencies remain.',
    },
    params: {
      zero_lint_warnings: {
        label: 'Require Zero Lint Warnings',
        description: 'Treat static analysis warnings as blocking release failures alongside errors.',
      },
      include_rollback_plan: {
        label: 'Include Rollback Checklist',
        description: 'Append configuration and version rollback steps to the release summary.',
      },
    },
    examplePrompt:
      'Run Release Checklist before handoff: verify build and lint together, check .env.example parity, and report any remaining blockers.',
  },
};

export function localizeSkill(skill: Skill, locale: Locale): Skill {
  const specSections =
    skill.specSections && skill.specSections.length > 0
      ? skill.specSections
      : getSkillSpecSections(skill.id, locale);

  if (locale === 'zh') {
    return {
      ...skill,
      specSections,
    };
  }
  const translation = DEFAULT_SKILLS_EN[skill.id];
  if (!translation) {
    return {
      ...skill,
      specSections,
    };
  }

  return {
    ...skill,
    subtitle: translation.subtitle,
    summary: translation.summary,
    whenToUse: translation.whenToUse,
    triggers: translation.triggers,
    phases: skill.phases.map((phase) => {
      const translatedPhase = translation.phases[phase.id];
      return translatedPhase ? { ...phase, ...translatedPhase } : phase;
    }),
    rules: skill.rules.map((rule) => ({
      ...rule,
      text: translation.rules[rule.id] ?? rule.text,
    })),
    params: skill.params.map((param) => {
      const translatedParam = translation.params[param.key];
      if (!translatedParam) return param;
      return {
        ...param,
        label: translatedParam.label,
        description: translatedParam.description,
        unit: translatedParam.unit ?? param.unit,
        options: param.options?.map((opt) => ({
          ...opt,
          label: translatedParam.options?.[opt.value] ?? opt.label,
        })),
      };
    }),
    specSections,
    examplePrompt: translation.examplePrompt,
  };
}
