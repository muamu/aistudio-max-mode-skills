import type { SkillSpecSection } from '../types/skill';
import type { Locale } from '../i18n/messages';

type LocalizedSpecsMap = Record<string, Record<Locale, SkillSpecSection[]>>;

export const BUILTIN_SKILL_SPECS: LocalizedSpecsMap = {
  'max-mode': {
    zh: [
      {
        id: 'mm-spec-plan',
        title: '1. 编码前验收计划规范（Verification Plan）',
        summary:
          '在修改或新建任何代码前，先用结构化验收清单锁定“怎样才算真正交付可用”，避免写完再补需求或漏掉关键状态。',
        bullets: [
          '核心用户旅程（Journeys）：提炼 1–3 条最高价值路径，每条拆解为 2–5 个操作步骤，并写明每一步执行后界面上必须可见的结果（例如：输入内容并提交 → 列表顶部新增条目 → 刷新页面后条目仍持久化存在）。',
          '关键界面状态矩阵（Screens & States）：逐一列出请求隐含的所有视图与边界状态，包括正常数据态、空态、加载态、表单校验错误态、弹窗态以及移动端响应式态。',
          '参考基线对照（Reference Parity）：若用户提供设计稿、截图或参考网址，明确需要逐项核对的布局结构、配色比例、字阶层级与交互细节。',
          '增量变更回归范围：针对二期改动，除验证新需求路径外，必须把可能受影响的既有核心路径加入回归清单。',
        ],
      },
      {
        id: 'mm-spec-testable',
        title: '2. 可测架构与原生无障碍契约（Testable by Construction）',
        summary:
          '从第一行代码开始就内置可测试性——浏览器自动化与真实用户都依赖清晰的无障碍语义树与确定性状态流。',
        bullets: [
          '模块化拆分：将视图组件、表单弹窗、纯逻辑规则与持久化模块拆分到清晰目录（如 src/components/、src/utils/），避免单文件巨石，让验证轮次的缺陷修复保持局部与高效。',
          '原生语义优先：一律使用 <button>、<a href>、<input> + <label>、<select>、<nav>、<main> 与 dialog；严禁用可点击的 <div> 冒充按钮导致快照中退化为无名节点。',
          '唯一且具体的可访问名称：所有图标按钮必须配备 aria-label，列表操作须区分对象（如“停用 Max Mode”而非五个同名“停用”）。',
          '审慎使用 data-testid：仅在无障碍树无法表达计数的容器或 Canvas/WebGL 画布表面补充 data-testid。',
          '确定性种子数据与严格校验：预置开箱即用的演示数据保证首屏即饱满，但严禁为了省事在提交空表单时静默塞入兜底默认值绕过校验。',
          '端到端状态闭环：任何表单提交、开关切换或筛选点击都必须真实更新列表、计数与持久化状态，不能只弹一个静态 Toast 假装成功。',
        ],
      },
      {
        id: 'mm-spec-unit',
        title: '3. 纯逻辑解耦与毫秒级单测硬门禁（Fast-Feedback Unit Tests）',
        summary:
          '把业务计算、状态机、筛选排序、校验与导出逻辑从 UI 组件中彻底剥离，使用 Node 原生测试运行器建立毫秒级防线。',
        bullets: [
          '零 DOM 依赖：纯逻辑模块放入 src/utils/*.ts 或 lib/*.ts，确保不依赖浏览器环境即可直接运行断言。',
          '测试框架与导入约定：使用 node:test 与 node:assert/strict 编写同级 *.test.ts，保持与业务代码一致的无扩展名相对导入。',
          '统一使用 npx --yes tsx --test 运行：直接执行裸 node --test 会在无扩展名导入或类型导入处报错，切勿为了迁就裸节点而改坏项目源码导入。',
          '硬性门禁规则：只要单元测试存在失败断言，必须先修复逻辑缺陷，严禁带着失败单测进入浏览器视觉验收。',
        ],
        codeExample: {
          language: 'ts',
          caption: '推荐的纯逻辑单元测试模板与执行命令',
          code: `import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInput, computeState } from './engine';

test('非法空输入返回明确的字段级错误', () => {
  const errors = validateInput({ name: '', slug: '' });
  assert.ok(errors.name);
  assert.ok(errors.slug);
});

test('状态转换满足幂等与边界约束', () => {
  assert.equal(computeState({ rounds: 3, max: 3 }).canIncrement, false);
});

// 运行命令：npx --yes tsx --test src/utils/engine.test.ts`,
        },
      },
      {
        id: 'mm-spec-budget',
        title: '4. 一次完整实现与验证轮次预算（Complete Build & Budgets）',
        summary:
          '在首次打开浏览器巡检前就完成所有必需页面、交互与校验，并严格约束验证轮次，防止在半成品上反复空转。',
        bullets: [
          '完整首轮交付：绝不先搭空壳再把交互留到“下一轮”，否则进入视觉评审后极易遗漏未接线的核心需求。',
          '严格轮次上限：新建应用/大功能默认上限 2 轮（受 max_rounds 参数控制）；增量小改动上限 1 轮。',
          '快照优先（Snapshot-First）：校验文本、列表条数、按钮禁用态与校验提示优先读取轻量 DOM 无障碍树快照，仅在关键视觉节点抓取 PNG 截图。',
          '视口去重：不要每轮无差别重复截取桌面端与移动端全量页面，移动端截图聚焦响应式重排、抽屉导航与横向溢出检查。',
        ],
      },
      {
        id: 'mm-spec-browser',
        title: '5. 真实浏览器巡检标准流程（Live Browser Playbook）',
        summary:
          '每一轮验证都遵循固定顺序，保证看到的永远是最新构建的真实渲染结果。',
        bullets: [
          '步骤 1（逻辑先行）：执行纯逻辑单元测试并全部通过。',
          '步骤 2（重建与重启）：运行编译构建并在禁用 HMR 环境下重启本地开发服务，避免检查过期缓存页面。',
          '步骤 3（首屏与控制台体检）：在基准桌面视口（1440×900）打开应用，抓取唯一命名的首屏截图（如 r1-desktop.png），检查浏览器控制台与网络请求零异常。',
          '步骤 4（端到端路径回放）：按验收计划逐步执行点击、输入、提交与刷新持久化检查；动态交互或滚动画布使用短视频录制验证流畅度。',
          '步骤 5（会话安全清理）：使用 trap 确保无论成功还是异常退出都自动关闭无头浏览器进程，避免内存泄漏。',
        ],
        codeExample: {
          language: 'bash',
          caption: '带自动清理机制的浏览器验证命令骨架',
          code: `trap 'playwright-cli close' EXIT
mkdir -p .playwright-cli && \\
  playwright-cli open --browser=chromium http://localhost:3000 && \\
  playwright-cli resize 1440 900 && \\
  playwright-cli screenshot --filename=.playwright-cli/r1-desktop.png && \\
  playwright-cli snapshot && \\
  playwright-cli console`,
        },
      },
      {
        id: 'mm-spec-critique',
        title: '6. 高级设计师评审量表与严重度分级（Critique & Severity Rubric）',
        summary:
          '审查每一张截图与快照时，以挑剔的高级产品设计师视角在动代码前先列出按严重度排序的 Top 3–5 缺陷及精准修法。',
        bullets: [
          '九维审查清单：需求还原度、核心路径闭环、视觉主次层级、对齐与留白间距、字阶与字体一致性、配色与 WCAG AA 对比度、移动端可用性（零横向滚动）、空态/加载/错误态完整度、参考稿一致度。',
          'High（必须阻断修复）：核心旅程失败、未捕获控制台异常、接口/资源加载失败、文字不可读或重叠裁切、缺失用户明确要求的功能、明显的参考稿偏离。',
          'Medium（优先改善）：视觉层级偏弱、控件宽度或间距不齐、移动端换行瑕疵、缺失次要反馈态。',
          'Low（按余量打磨）：细微视觉润色。',
          'Ignore（绝不为此重跑整轮）：缺失 favicon.ico、不影响功能的第三方提示或开发工具横幅。',
        ],
      },
      {
        id: 'mm-spec-fix',
        title: '7. 精准局部修复、失效恢复与诚实交付（Fix & Handoff Discipline）',
        summary:
          '修复阶段做外科手术式局部修改，绝不推倒重写破坏已通过的校验与交互逻辑，并确保最后一次改动后全部门禁刷新通过。',
        bullets: [
          '局部修改纪律：按 High -> Medium 顺序精准替换受影响的函数或 JSX 片段，保留既有的表单校验与状态处理器。',
          '新鲜度原则：只有发生在最后一次代码改动之后的单测、编译、Lint 与浏览器检查才算有效；绝不带着过期检查或失败构建结束任务。',
          '浏览器异常处理：若控件在快照中缺失或无名称，视为真实无障碍缺陷直接修复应用源码，而非用盲点坐标绕过；若被弹窗遮挡则先交互关闭遮挡层。',
          '诚实简洁汇报：交付时用 2–3 句平实语言说明已完成的能力与任何未验证/需配置事项，绝不捏造未实际测过的结果。',
        ],
      },
    ],
    en: [
      {
        id: 'mm-spec-plan',
        title: '1. Pre-Code Verification Plan Spec',
        summary:
          'Before writing or modifying code, lock down observable acceptance criteria so critical states and user journeys are never overlooked.',
        bullets: [
          'Core User Journeys: Write 1–3 highest-value workflows as 2–5 concrete steps each, specifying what must be visibly true after every action (e.g., submit form -> item appears in list -> reload -> item persists).',
          'Screen & State Matrix: Enumerate every implied screen and edge state upfront—populated, empty, loading, validation error, modal dialogs, and mobile responsive views.',
          'Reference Parity: When the user provides mockups, screenshots, or a reference URL, itemize layout, palette, typography, and spacing expectations to audit side by side.',
          'Follow-Up Regression Scope: For incremental requests, test both the newly changed flow and existing journeys that the edit could regress.',
        ],
      },
      {
        id: 'mm-spec-testable',
        title: '2. Testable Architecture & Native Accessibility Contract',
        summary:
          'Bake testability into the codebase from the first commit—both assistive technology and automated browser snapshots rely on clean semantic HTML.',
        bullets: [
          'Modular File Boundaries: Split views, forms, modals, and domain utilities into focused modules (src/components/, src/utils/) so surgical verification-round fixes stay fast and safe.',
          'Native Controls Only: Use <button>, <a href>, <input> paired with <label>, <select>, <nav>, <main>, and dialog semantics—never clickable <div> elements that degrade into unnamed generic nodes.',
          'Specific Accessible Names: Every icon-only button requires a clear aria-label, and repeated list actions must disambiguate targets (e.g., "Disable Max Mode" instead of five identical "Disable" buttons).',
          'Scoped data-testid Usage: Reserve data-testid strictly for containers checked by count or opaque canvas/WebGL surfaces where the accessibility tree cannot inspect internals.',
          'Deterministic Seed Data Without Validation Bypass: Ship realistic initial seed data so journeys work immediately, but never silently backfill invalid or empty form fields to fake success.',
          'End-to-End State Wiring: Every form submit, filter, or toggle must mutate real application state (lists, counters, persistence) rather than showing a static placeholder toast.',
        ],
      },
      {
        id: 'mm-spec-unit',
        title: '3. Pure Logic Decoupling & Fast-Feedback Unit Tests',
        summary:
          'Separate business rules, validators, sorting, and data serialization from UI rendering and guard them with millisecond node:test assertions.',
        bullets: [
          'Zero DOM Coupling: Place deterministic calculations and state transitions in standalone src/utils/*.ts or lib/*.ts modules runnable directly in Node.',
          'Native Test Runner: Write co-located *.test.ts files using node:test and node:assert/strict with the same extensionless relative imports used by the app.',
          'Execute via npx --yes tsx --test: Plain node --test fails on extensionless TypeScript imports and path aliases; run tsx rather than rewriting application imports.',
          'Hard Gate Policy: If any unit test fails, fix the logic bug immediately before spending tokens on browser captures.',
        ],
        codeExample: {
          language: 'ts',
          caption: 'Canonical pure-logic unit test template & runner command',
          code: `import test from 'node:test';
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

// Run: npx --yes tsx --test src/utils/engine.test.ts`,
        },
      },
      {
        id: 'mm-spec-budget',
        title: '4. Build-Complete-First & Verification Round Budgets',
        summary:
          'Deliver the full requested feature set before entering visual inspection, and enforce strict round budgets to avoid open-ended churn.',
        bullets: [
          'Complete Initial Pass: Implement every requested screen, handler, and form validation before Round 1—never defer core functionality to later polish loops.',
          'Strict Round Caps: Maximum 2 verification rounds for initial builds (tunable via max_rounds), and maximum 1 targeted round for follow-up edits.',
          'Snapshot-First Evidence: Use lightweight accessibility tree snapshots to verify text, counts, and validation messages; capture PNG screenshots only at key visual states.',
          'Viewport Deduplication: Avoid capturing duplicate desktop and mobile screenshots on every step; audit mobile (390×844) specifically for responsive reflow and overflow.',
        ],
      },
      {
        id: 'mm-spec-browser',
        title: '5. Live Browser Verification Playbook',
        summary:
          'Follow an exact sequence in every verification round so you always inspect live, freshly compiled output.',
        bullets: [
          'Step 1 (Logic First): Run unit test suites via tsx --test and confirm 100% pass.',
          'Step 2 (Build & Restart): Compile the bundle cleanly and restart the dev server whenever HMR is disabled so the browser never loads stale code.',
          'Step 3 (First Paint & Console Audit): Open at baseline desktop (1440×900), save a uniquely named screenshot (e.g. r1-desktop.png), and inspect console errors and failed network requests.',
          'Step 4 (Journey Replay): Execute each planned journey step via semantic locators or fresh snapshot refs, verifying persistence across reload and recording short video clips for motion.',
          'Step 5 (Guaranteed Cleanup): Always wrap sessions with a trap handler to close headless Chromium on exit.',
        ],
        codeExample: {
          language: 'bash',
          caption: 'Session-safe browser verification command skeleton',
          code: `trap 'playwright-cli close' EXIT
mkdir -p .playwright-cli && \\
  playwright-cli open --browser=chromium http://localhost:3000 && \\
  playwright-cli resize 1440 900 && \\
  playwright-cli screenshot --filename=.playwright-cli/r1-desktop.png && \\
  playwright-cli snapshot && \\
  playwright-cli console`,
        },
      },
      {
        id: 'mm-spec-critique',
        title: '6. Senior Product Designer Critique & Severity Rubric',
        summary:
          'Review every capture objectively—not as its author—and document the top 3–5 ranked defects with concrete fixes before editing any code.',
        bullets: [
          '9-Point Checklist: Request fidelity, working journeys, visual hierarchy, alignment & spacing, deliberate typography, WCAG AA color & contrast, mobile usability (zero horizontal scroll), state completeness (empty/loading/error/focus), and reference match.',
          'High (Blocking): Broken journey, uncaught exception, failed asset/API request, unreadable or overlapping/clipped UI, missing requested feature, or major reference mismatch.',
          'Medium (Important): Weak hierarchy, misaligned control widths or spacing, awkward mobile line wraps, or missing secondary states.',
          'Low (Polish): Minor aesthetic refinements.',
          'Ignore (Do not burn a round): Missing favicon.ico, benign dev-tool banners, or expected optional-service fallback notices.',
        ],
      },
      {
        id: 'mm-spec-fix',
        title: '7. Surgical Fixes, Failure Recovery & Honest Handoff',
        summary:
          'Resolve ranked defects via targeted edits without breaking working handlers, and re-run all checks fresh after the final edit.',
        bullets: [
          'Surgical Edits Only: Patch affected functions or JSX blocks in severity order; never overwrite working validation or state handlers during layout adjustments.',
          'Fresh-After-Last-Edit Rule: Compilation, linting, unit tests, and browser checks are valid only when run after your very last code modification.',
          'Browser Misbehavior Handling: Missing or unnamed controls in snapshots indicate a real accessibility bug in the app—fix the markup instead of hacking coordinates. Interact with covering modals before clicking underlying controls.',
          'Honest Concise Handoff: Summarize completed capabilities and any remaining caveats or unverified items plainly without fabricating checks you did not run.',
        ],
      },
    ],
  },
  'frontend-craft': {
    zh: [
      {
        id: 'fc-spec-order',
        title: '1. 冲突裁决优先级（Order of Resolution）',
        summary: '当视觉风格与工程可用性发生冲突时，严格按以下五级顺序裁决，低优先级规则绝不破坏高优先级底线。',
        bullets: [
          'P1 功能完备：每个交互控件必须具备真实有效的事件处理器，零死链与占位空壳。',
          'P2 可读与无障碍：正文对比度 >= 4.5:1、大标题 >= 3:1、可见 focus-visible 焦点环、移动端触控目标 >= 44px、尊重 prefers-reduced-motion。',
          'P3 布局稳固：1440px 桌面基准与 390px 移动基准均无溢出、无裁切，所有按钮与导航单行显示（whitespace-nowrap shrink-0）。',
          'P4 空间与圆角数学：容器外边距 >= 子元素间距，按钮水平内边距约为垂直的 2 倍，嵌套圆角遵循 r_inner = r_outer - padding。',
          'P5 领域美学：克制的 60-30-10 配色与刻意挑选的字体组合。',
        ],
      },
      {
        id: 'fc-spec-zeropill',
        title: '2. 零胶囊元数据与去模板化清单',
        summary: '消除典型“AI 模板感”的最有效手段：移除静态彩色胶囊堆叠、代码注释标题与伪遥测装饰。',
        bullets: [
          '静态元数据（分类、版本号、更新时间、计数）一律使用无框清爽文本加 “·” 分隔，仅真正可点击的筛选切换器才可使用分段按钮样式。',
          '禁用 // 01_PIPELINE 式机械前缀、禁用标题旁的呼吸脉冲绿点、禁用 border-l-4 左侧粗色条、禁用卡片嵌套卡片。',
          '字体搭配遵守 2+1 原则（1 个展示字体 + 1 个高可读正文字体 + 1 个仅用于代码/数字的等宽字体），禁用懒惰默认字体堆砌，数字指标统一 tabular-nums。',
        ],
        codeExample: {
          language: 'tsx',
          caption: '零胶囊元数据与分段筛选按钮的正确对比',
          code: `// ✅ 静态元数据：清爽无框文本 + 分隔符
<div className="flex items-center gap-2 text-xs text-slate-500">
  <span>核心模式</span>
  <span aria-hidden="true">·</span>
  <span className="font-mono tabular-nums">v2.0.0</span>
  <span aria-hidden="true">·</span>
  <span>官方默认</span>
</div>

// ✅ 交互式筛选器：真实 <button> 分段控件
<div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg">
  <button type="button" className="px-3 py-1.5 text-xs font-medium bg-white rounded-md">
    推荐
  </button>
</div>`,
        },
      },
      {
        id: 'fc-spec-topbar',
        title: '3. 顶栏契约与双主题适配纪律',
        summary: '保持顶部栏极简有序，并在需要明暗切换时彻底避免暗字配暗底的对比度分裂问题。',
        bullets: [
          '顶栏严格控制区段数量（品牌或面包屑 + 简洁导航/最多 1 个主 CTA），次级模式开关放入工作区侧栏或工具条。',
          'Tailwind CSS v4 使用类切换暗色主题时，必须在 @import "tailwindcss"; 下方声明 @custom-variant dark (&:where(.dark, .dark *));，禁止使用 !important 全局反色覆盖。',
          '微交互动效严格控制在 100–200ms 且仅动画化 transform / opacity 合成层属性。',
        ],
      },
    ],
    en: [
      {
        id: 'fc-spec-order',
        title: '1. Order of Resolution',
        summary: 'When aesthetic preferences conflict with usability, resolve strictly in this priority order—lower rules never override higher ones.',
        bullets: [
          'P1 Function: Every rendered button, tab, and form control must have a real working handler—zero dead clicks or placeholder boxes.',
          'P2 Legibility & Accessibility: WCAG AA contrast (4.5:1 text, 3:1 large), visible focus-visible rings, >= 44px mobile touch targets, and prefers-reduced-motion compliance.',
          'P3 Layout Integrity: Full 1440px desktop presence and zero overflow at 390px mobile; single-line controls via whitespace-nowrap shrink-0.',
          'P4 Spatial Math: Outer container padding >= inner child gap, button horizontal padding ~2x vertical, and nested radius math r_inner = r_outer - padding.',
          'P5 Domain Aesthetics: Disciplined 60-30-10 color allocation and intentional typography.',
        ],
      },
      {
        id: 'fc-spec-zeropill',
        title: '2. Zero-Pill Metadata & Anti-Slop Discipline',
        summary: 'Eliminate generic template clutter by replacing static rounded badge piles and faux-technical chrome with crisp typographic hierarchy.',
        bullets: [
          'Render static metadata (categories, versions, dates, counts) as unboxed inline text with subtle "·" separators; reserve segmented backgrounds strictly for interactive filter buttons.',
          'Ban "// 01_PIPELINE" code-comment headers, decorative pulsing status dots, thick border-l-4 accent bars, and card-within-card nesting.',
          'Follow the 2+1 font rule (1 display + 1 body + 1 monospace strictly for code/data) and enforce tabular-nums on all numeric metrics.',
        ],
        codeExample: {
          language: 'tsx',
          caption: 'Clean unboxed metadata vs interactive segmented filter control',
          code: `// ✅ Static metadata: unboxed text with subtle separators
<div className="flex items-center gap-2 text-xs text-slate-500">
  <span>Core Modes</span>
  <span aria-hidden="true">·</span>
  <span className="font-mono tabular-nums">v2.0.0</span>
  <span aria-hidden="true">·</span>
  <span>Built-in</span>
</div>

// ✅ Interactive filter: functional segmented <button>
<div className="inline-flex gap-1 p-1 bg-slate-100 rounded-lg">
  <button type="button" className="px-3 py-1.5 text-xs font-medium bg-white rounded-md">
    Recommended
  </button>
</div>`,
        },
      },
      {
        id: 'fc-spec-topbar',
        title: '3. Top Bar Contract & Dual-Theme Hygiene',
        summary: 'Keep top bars calm and scannable, and pair surface/text tokens completely whenever supporting dark mode.',
        bullets: [
          'Restrict top headers to concise breadcrumbs/navigation and a single primary CTA; move workspace switches into the sidebar or below-the-fold toolbar.',
          'In Tailwind v4, declare @custom-variant dark (&:where(.dark, .dark *)); beneath @import "tailwindcss"; when toggling .dark on <html>, and never use !important inversion hacks.',
          'Keep routine UI transitions within 100–200ms and animate compositor-only properties (transform, opacity).',
        ],
      },
    ],
  },
  'browser-inspector': {
    zh: [
      {
        id: 'bi-spec-commands',
        title: '1. 无头浏览器巡检命令速查与模态选择',
        summary: '根据验证目的选择性价比最高的观测手段：文本与表单态用 snapshot，布局对齐用 screenshot，动效与滚动用 video。',
        bullets: [
          'DOM 与状态核对：优先调用 snapshot 读取无障碍树与元素引用（ref），严禁在未查看最新快照前凭空猜测 eN 编号。',
          '视觉截图命名：每张截图必须写入隔离目录并使用唯一轮次/视口文件名（如 r1-desktop.png、r2-mobile.png），绝不覆盖前轮证据。',
          '控制台与网络检查：每次首屏与关键操作后调用 console 与 requests 确认零未捕获异常和资源 4xx/5xx。',
        ],
        codeExample: {
          language: 'bash',
          caption: 'Playwright CLI 常用巡检与录像命令',
          code: `# 快照、点击、填表与控制台检查
playwright-cli open --browser=chromium http://localhost:3000
playwright-cli resize 1440 900
playwright-cli snapshot
playwright-cli console

# 录制滚动或动效视频
playwright-cli video-start .playwright-cli/scroll-check.webm
playwright-cli mousewheel 0 500
playwright-cli video-stop`,
        },
      },
      {
        id: 'bi-spec-recovery',
        title: '2. 超时恢复、Canvas 输入与进程清理规范',
        summary: '避免无头 Chromium 进程残留或因软件渲染循环导致的点击超时。',
        bullets: [
          '强制退出清理：脚本顶部始终声明 trap \'playwright-cli close\' EXIT，禁止用 && 把 close 挂在最后导致中途报错跳过清理。',
          'Canvas/WebGL 交互：对于画布内部交互，使用原生坐标与键盘事件（mousemove / mousedown / keydown）替代会等待导航收敛的定位器点击。',
          '异常恢复：遇到挂起时先查 console 日志并执行 kill-all 清理孤儿进程，切勿盲目重复重试同一卡死命令。',
        ],
      },
    ],
    en: [
      {
        id: 'bi-spec-commands',
        title: '1. Inspection Modalities & Command Reference',
        summary: 'Pick the lowest-cost evidence modality for each check: snapshots for DOM/text, screenshots for static layout, and video for motion.',
        bullets: [
          'DOM & State Verification: Prefer accessibility snapshots to verify counts, labels, and form state; never invent or reuse stale eN refs across DOM mutations.',
          'Unique Capture Filenames: Store screenshots under .playwright-cli/ with round- and viewport-specific names (r1-desktop.png, r2-mobile.png) without overwriting earlier captures.',
          'Console & Network Audits: Run console and requests after first paint and critical mutations to catch uncaught exceptions or broken assets.',
        ],
        codeExample: {
          language: 'bash',
          caption: 'Core Playwright CLI audit & recording workflow',
          code: `# Open, inspect snapshot, and audit console logs
playwright-cli open --browser=chromium http://localhost:3000
playwright-cli resize 1440 900
playwright-cli snapshot
playwright-cli console

# Capture scroll or transition video
playwright-cli video-start .playwright-cli/scroll-check.webm
playwright-cli mousewheel 0 500
playwright-cli video-stop`,
        },
      },
      {
        id: 'bi-spec-recovery',
        title: '2. Timeout Recovery, Canvas Input & Session Cleanup',
        summary: 'Keep container resources clean and avoid actionability stalls on busy render loops.',
        bullets: [
          'Guaranteed Teardown: Always declare trap \'playwright-cli close\' EXIT at the top of chained commands rather than gating close behind &&.',
          'Canvas / WebGL Input: Drive canvas interiors with raw coordinate and keyboard events (mousemove, mousedown, keydown) instead of locator clicks.',
          'Stall Recovery: Inspect console output and run kill-all to purge orphaned browser processes before retrying.',
        ],
      },
    ],
  },
  'test-first-architect': {
    zh: [
      {
        id: 'tf-spec-pattern',
        title: '1. 纯逻辑分层与边界测试清单',
        summary: '让核心业务规则脱离 React 生命周期，保证每次重构都在 1 秒内拿到确定性回归反馈。',
        bullets: [
          '将过滤排序、表单验证、序列化/反序列化、状态机跃迁抽离至纯 TypeScript 模块（输入 -> 输出，无 window/localStorage 隐式依赖）。',
          '每个导出函数至少覆盖：标准正常流、空值/空白边界、非法格式拒绝、重复冲突与幂等调用四类断言。',
        ],
      },
    ],
    en: [
      {
        id: 'tf-spec-pattern',
        title: '1. Pure Layer Boundaries & Assertion Matrix',
        summary: 'Keep core domain logic independent of React lifecycles so every refactor gets deterministic sub-second regression coverage.',
        bullets: [
          'Extract filtering, sorting, validation, serialization, and state transitions into pure TypeScript functions free of implicit window/localStorage dependencies.',
          'Cover four assertion classes per exported function: happy path, empty/whitespace input, malformed rejection, and collision/idempotency edge cases.',
        ],
      },
    ],
  },
  'security-baseline': {
    zh: [
      {
        id: 'sb-spec-four',
        title: '1. 四大默认安全防线（Secure-by-Default）',
        summary: '所有涉及数据存储、外部输入或后端接口的功能均须默认满足四项不可妥协的安全基线。',
        bullets: [
          '凭据隔离：严禁在源码或前端打包产物中硬编码 API Key、数据库连接串或 OAuth 私钥；私有密钥仅驻留服务端 process.env，并在 .env.example 记录占位说明。',
          '输入校验与参数化查询：对所有请求体、路径与查询参数执行白名单类型校验，SQL/数据库查询一律使用参数绑定。',
          '防注入渲染：使用框架安全文本绑定，严禁将未净化的用户字符串直接写入 innerHTML 或危险 URL 协议（javascript:）。',
          '服务端鉴权与归属核验：所有写操作与私有数据读取必须在服务端校验会话主体及资源归属权，不信任客户端传来的角色或用户 ID。',
        ],
      },
    ],
    en: [
      {
        id: 'sb-spec-four',
        title: '1. Four Non-Negotiable Security Baselines',
        summary: 'Enforce secure-by-default invariants across every API route, storage layer, and untrusted input boundary.',
        bullets: [
          'Credential Isolation: Never hardcode API keys, database URLs, or OAuth secrets; keep private secrets strictly in server-side process.env with sanitized placeholders in .env.example.',
          'Input Validation & Parameterized Queries: Validate all external payloads against explicit schemas and bind query parameters strictly.',
          'Safe Output Encoding: Rely on framework text bindings; never inject untrusted strings into raw HTML sinks or unvalidated javascript: URLs.',
          'Server-Side Auth & Ownership: Verify authenticated identity and resource ownership server-side for every private read or mutation.',
        ],
      },
    ],
  },
  'api-contract-designer': {
    zh: [
      {
        id: 'ac-spec-state',
        title: '1. 契约共享与四态异步模型',
        summary: '用单一类型文件消除前后端字段分歧，并为每次异步交互提供完整可恢复的界面反馈。',
        bullets: [
          '统一共享 Request / Response / Error 类型，错误体显式区分 4xx 客户端校验错误与 5xx 可重试瞬态故障。',
          '客户端请求状态显式覆盖 idle / loading / success / error，保留用户已填表单并在错误态提供一键重试。',
        ],
      },
    ],
    en: [
      {
        id: 'ac-spec-state',
        title: '1. Shared Contracts & Four-State Async Model',
        summary: 'Eliminate client-server schema drift with a single TypeScript contract and explicit recoverable UI states.',
        bullets: [
          'Share Request, Response, and typed Error definitions, separating 4xx validation errors from 5xx retryable transient failures.',
          'Model idle, loading, success, and error states explicitly while preserving user form inputs and offering a clear retry affordance.',
        ],
      },
    ],
  },
  'performance-profiler': {
    zh: [
      {
        id: 'pp-spec-budget',
        title: '1. 延迟预算与合成层动效规范',
        summary: '在保证视觉质感的前提下将常规交互延迟稳定控制在 200ms 以内。',
        bullets: [
          '将高频状态（搜索输入、指针坐标、动画帧）下沉到最小子组件或 useRef，防止整页树无效重渲染。',
          '所有过渡与入场动效仅操作 transform、opacity、filter，避免触发回流重绘（Layout Thrashing）。',
        ],
      },
    ],
    en: [
      {
        id: 'pp-spec-budget',
        title: '1. Latency Budgets & Compositor-Only Motion',
        summary: 'Keep routine interactions snappy under 200ms while preserving refined visual polish.',
        bullets: [
          'Colocate high-frequency state (search keystrokes, pointer coords, animation refs) in leaf components or useRef to prevent whole-tree re-renders.',
          'Restrict transitions strictly to transform, opacity, and filter to eliminate layout thrashing.',
        ],
      },
    ],
  },
  'release-checklist': {
    zh: [
      {
        id: 'rc-spec-gate',
        title: '1. 最终交付并行门禁',
        summary: '在最后一次代码编辑后并行通过编译与静态分析，确保生产包与运行环境一致可用。',
        bullets: [
          '同时执行生产构建（npm run build）与类型/静态检查（npm run lint），捕获所有未定义变量、缺失导入与类型不匹配。',
          '核对 package.json 启动脚本、.env.example 变量清单与已知边界条件后再完成交付。',
        ],
      },
    ],
    en: [
      {
        id: 'rc-spec-gate',
        title: '1. Final Parallel Ship Gate',
        summary: 'Run production build and static linting together strictly after the final code change.',
        bullets: [
          'Co-execute production compilation (npm run build) and linting (npm run lint) to catch undefined names, missing imports, and type mismatches.',
          'Verify package.json startup scripts, .env.example completeness, and documented caveats before handoff.',
        ],
      },
    ],
  },
};

export function getSkillSpecSections(
  skillId: string,
  locale: Locale
): SkillSpecSection[] {
  return BUILTIN_SKILL_SPECS[skillId]?.[locale] ?? [];
}
