import type { Skill, SkillCategory } from '../types/skill';

export const SKILL_CATEGORIES: SkillCategory[] = [
  '核心模式',
  '质量验证',
  '工程架构',
  '设计系统',
  '安全合规',
  '交付运维',
];

export const DEFAULT_ENABLED_SKILL_IDS: string[] = [
  'max-mode',
  'frontend-craft',
  'test-first-architect',
];

export const DEFAULT_SKILLS: Skill[] = [
  {
    id: 'max-mode',
    slug: 'max-mode',
    name: 'Max Mode',
    subtitle: '深度交付与闭环验证模式',
    category: '核心模式',
    author: 'Skill Hub Core',
    version: '2.0.0',
    updatedAt: '2026-11-24',
    featured: true,
    isBuiltIn: true,
    summary:
      '仿照 AI Studio Max Mode 设计的端到端工程交付技能。以「计划验收 → 纯逻辑单测 → 一次完整构建 → 真实浏览器巡检 → 严格设计评审 → 定向修复复检」的闭环替代“只编译不运行”的浅层交付。',
    whenToUse:
      '需要高质量交付完整 Web 应用、复杂交互功能或关键重构，且希望 Agent 在结束前真正看到页面运行并修完高优先级缺陷时启用。',
    triggers: ['max mode', '深度验证', '闭环交付', '真实浏览器巡检', '严格评审'],
    phases: [
      {
        id: 'mm-1',
        title: '制定验收计划',
        objective: '在动笔写代码前梳理 1–3 条核心用户路径与必须覆盖的界面状态（正常态、空态、校验错误态、响应式）。',
        deliverable: '包含前置条件与可见断言的用户旅程清单',
        gate: '每条路径都有明确可观察的 DOM 或视觉结果',
      },
      {
        id: 'mm-2',
        title: '可测架构与纯逻辑单测',
        objective: '将规则计算、状态转换、数据校验与 UI 组件解耦，使用 node:test 先行覆盖边界与回归用例。',
        deliverable: '独立逻辑模块（utils/*.ts）与对应的 *.test.ts 单测套件',
        gate: '全部单元测试毫秒级通过，零断言失败',
      },
      {
        id: 'mm-3',
        title: '一次完整实现',
        objective: '在首轮浏览器巡检前一次性补齐全部页面、按钮处理器、表单校验与持久化状态，避免半成品占位。',
        deliverable: '可编译、无死链、带确定性种子数据的完整应用',
        gate: '编译通过且全部交互控件具备语义化可访问名称',
      },
      {
        id: 'mm-4',
        title: '真实浏览器巡检',
        objective: '重启服务后在无头 Chromium 中按验收路径逐步操作，结合 DOM 快照、视口截图与控制台日志检查实际表现。',
        deliverable: '桌面端与移动端关键状态证据、零未捕获异常记录',
        gate: '无控制台运行时报错、无资源加载失败、核心路径全通',
      },
      {
        id: 'mm-5',
        title: '严格设计师视角评审',
        objective: '跳出作者视角，按严重度（High / Medium / Low）列出 Top 3–5 缺陷：需求还原、层级秩序、间距对齐、对比度与移动适配。',
        deliverable: '按严重度排序的缺陷与精准修复方案清单',
        gate: '识别并记录所有阻断级视觉或功能问题',
      },
      {
        id: 'mm-6',
        title: '定向修复与最终复检',
        objective: '仅针对缺陷做精准局部修改，修改后在轮次预算内再次运行单测、编译、Lint 与浏览器复检。',
        deliverable: '最终验证通过的构建与诚实简洁的交付总结',
        gate: '最后一次代码改动后所有门禁均重新执行且通过',
      },
    ],
    rules: [
      {
        id: 'mm-r1',
        kind: 'must',
        text: '所有纯业务规则与校验逻辑必须解耦并通过单元测试后，再进入浏览器视觉验收。',
      },
      {
        id: 'mm-r2',
        kind: 'must',
        text: '每次代码修改后必须重新编译、重启预览服务并复跑验证，绝不复用过期检查结果。',
      },
      {
        id: 'mm-r3',
        kind: 'must',
        text: '原生语义优先（button / input / label / dialog），禁止使用不可访问的 div 充当交互控件。',
      },
      {
        id: 'mm-r4',
        kind: 'must',
        text: '严格控制验证轮次预算（新功能上限 2 轮，增量改动上限 1 轮），优先使用 DOM 快照降低开销。',
      },
      {
        id: 'mm-r5',
        kind: 'never',
        text: '严禁跳过首轮完整实现，在未接通交互与表单校验的半成品上空转视觉微调。',
      },
      {
        id: 'mm-r6',
        kind: 'never',
        text: '严禁为了通过自动化校验而静默填充非法表单默认值，或在界面中暴露调试专用面板。',
      },
    ],
    params: [
      {
        key: 'max_rounds',
        label: '最大验证轮次',
        description: '控制“巡检 → 评审 → 修复 → 复检”的最大循环次数，防止无限空转。',
        type: 'number',
        defaultValue: 2,
        min: 1,
        max: 3,
        unit: '轮',
      },
      {
        key: 'unit_test_gate',
        label: '纯逻辑单测硬门禁',
        description: '要求在启动浏览器巡检前，核心状态与校验模块必须通过 node:test 单元测试。',
        type: 'boolean',
        defaultValue: true,
      },
      {
        key: 'viewport_audit',
        label: '视口审查范围',
        description: '选择在浏览器验证阶段需要覆盖的设备视口组合。',
        type: 'select',
        defaultValue: 'desktop-and-mobile',
        options: [
          { value: 'desktop-and-mobile', label: '桌面端 (1440×900) + 移动端 (390×844)' },
          { value: 'desktop-only', label: '仅桌面端 (1440×900)' },
          { value: 'responsive-matrix', label: '全响应式矩阵 (桌面 / 平板 / 移动)' },
        ],
      },
      {
        key: 'severity_gate',
        label: '阻断修复阈值',
        description: '决定哪一级别的评审缺陷必须在本轮修复后方可结束交付。',
        type: 'select',
        defaultValue: 'high-only',
        options: [
          { value: 'high-only', label: '仅阻断 High 级缺陷（推荐）' },
          { value: 'high-and-medium', label: '阻断 High + Medium 级缺陷（严苛）' },
        ],
      },
      {
        key: 'snapshot_first',
        label: 'DOM 快照优先策略',
        description: '验证文本、列表计数与表单状态时优先抓取无障碍树快照，仅关键视觉节点截图。',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    examplePrompt:
      '请启用 Max Mode 技能构建一个新的任务排期面板：先输出验收路径与纯逻辑单测，完整实现交互与校验后，在浏览器中实测桌面与移动端效果，按严重度修复发现的 Top 缺陷并复检通过。',
  },
  {
    id: 'frontend-craft',
    slug: 'frontend-craft',
    name: 'Frontend Craft',
    subtitle: '高定前端视觉与防模板化规范',
    category: '设计系统',
    author: 'Design Systems',
    version: '1.6.2',
    updatedAt: '2026-11-20',
    isBuiltIn: true,
    summary:
      '消除通用 AI 模板感的前端设计宪法：落实 60-30-10 色彩纪律、零静态胶囊元数据、清晰的字体层级与表格式数字，以及克制的单层卡片海拔。',
    whenToUse:
      '新建或重构 Web 应用界面、SaaS 控制台、作品集与交互式工具页面时启用。',
    triggers: ['视觉设计', 'UI 重构', '设计规范', '排版与配色'],
    phases: [
      {
        id: 'fc-1',
        title: '视觉基调与色彩预算',
        objective: '确立 60% 中性画布、30% 结构表面与 10% 强调色，确保正文对比度达到 WCAG AA 标准。',
        deliverable: '统一的语义化色板与单层海拔策略',
        gate: '不存在刺眼霓虹渐变或无意义的多层嵌套卡片',
      },
      {
        id: 'fc-2',
        title: '字体层级与零胶囊排版',
        objective: '选用非默认展示字体搭配清晰正文字体，元信息采用纯文本加分隔符而非胶囊徽章。',
        deliverable: '包含 tabular-nums 与 text-wrap: balance 的排版系统',
        gate: '所有导航与按钮单行显示不折行，数字列垂直对齐',
      },
      {
        id: 'fc-3',
        title: '完整交互态与响应布局',
        objective: '补齐空态、加载态、错误态、键盘焦点环及移动端触控尺寸（>= 44px）。',
        deliverable: '全状态闭环的响应式界面组件',
        gate: '1440px 与 390px 下均无横向溢出与文字裁切',
      },
    ],
    rules: [
      {
        id: 'fc-r1',
        kind: 'must',
        text: '静态分类、日期与计数等元数据使用清爽无框文本与 “·” 分隔符呈现。',
      },
      {
        id: 'fc-r2',
        kind: 'must',
        text: '数字指标、计数与表格数值统一应用 tabular-nums 等宽数字对齐。',
      },
      {
        id: 'fc-r3',
        kind: 'never',
        text: '严禁在标题或状态栏旁添加无实际遥测意义的脉冲呼吸绿点或 // 代码注释前缀。',
      },
      {
        id: 'fc-r4',
        kind: 'never',
        text: '严禁使用左侧粗色条（border-l-4）或卡片套卡片的冗余层级。',
      },
    ],
    params: [
      {
        key: 'palette_mode',
        label: '界面主题策略',
        description: '指定工作区默认的明暗表面组合。',
        type: 'select',
        defaultValue: 'crisp-light',
        options: [
          { value: 'crisp-light', label: '清爽中性亮色（低饱和冷灰画布）' },
          { value: 'slate-dark', label: '深邃石板暗色（光学补偿字重）' },
          { value: 'dual-theme', label: '明暗双主题切换（严格成对适配）' },
        ],
      },
      {
        key: 'zero_pill_metadata',
        label: '严格零胶囊元数据',
        description: '强制将静态标签、日期与版本元数据渲染为无框文本，禁止彩色圆角胶囊堆叠。',
        type: 'boolean',
        defaultValue: true,
      },
      {
        key: 'motion_budget_ms',
        label: '常规微交互响应预算',
        description: '悬停、切换与弹层过渡动画的最大时长上限。',
        type: 'number',
        defaultValue: 180,
        min: 100,
        max: 250,
        unit: 'ms',
      },
    ],
    examplePrompt:
      '遵循 Frontend Craft 规范重做当前仪表盘页面，移除所有冗余胶囊徽章与卡片嵌套，改用 1px 细线分隔与清晰排版层级。',
  },
  {
    id: 'browser-inspector',
    slug: 'browser-inspector',
    name: 'Browser Inspector',
    subtitle: '自动化浏览器巡检与 DOM 快照',
    category: '质量验证',
    author: 'QA Automation',
    version: '1.3.0',
    updatedAt: '2026-11-18',
    isBuiltIn: true,
    summary:
      '基于 Playwright CLI 驱动无头 Chromium 执行端到端交互验证：通过无障碍树快照定位真实控件，捕获控制台错误、网络异常与关键视口截图。',
    whenToUse:
      '需要验证页面渲染效果、排查控制台报错、测试真实点击流或录制交互动画时启用。',
    triggers: ['浏览器验证', 'playwright', '截图检查', '控制台报错', '端到端测试'],
    phases: [
      {
        id: 'bi-1',
        title: '冷启动与首屏体检',
        objective: '启动无头 Chromium 访问目标地址，调整至基准视口并抓取首屏无障碍快照与控制台日志。',
        deliverable: '首屏可访问树引用清单与网络状态记录',
        gate: '页面主内容可见，无 4xx/5xx 关键资源失败',
      },
      {
        id: 'bi-2',
        title: '核心路径回放',
        objective: '严格使用快照引用（ref）执行点击、输入与提交操作，核对每次操作后的状态变化。',
        deliverable: '关键步骤前后对比快照与目标状态截图',
        gate: '每步交互均有预期 DOM 状态更新',
      },
      {
        id: 'bi-3',
        title: '会话清理与归档',
        objective: '验证结束后自动关闭浏览器进程并清理临时会话，避免残留进程占用内存。',
        deliverable: '唯一命名的验证截图与问题摘要',
        gate: '无挂起 Chromium 后台进程',
      },
    ],
    rules: [
      {
        id: 'bi-r1',
        kind: 'must',
        text: '每次点击前必须先读取最新快照，使用准确的元素引用或语义定位器。',
      },
      {
        id: 'bi-r2',
        kind: 'must',
        text: '串联命令时务必通过 trap 保证异常退出也能自动 close 浏览器会话。',
      },
      {
        id: 'bi-r3',
        kind: 'never',
        text: '严禁覆盖历史截图文件名，每次捕获须使用带轮次与视口标识的独立文件名。',
      },
    ],
    params: [
      {
        key: 'desktop_viewport',
        label: '默认桌面基准分辨率',
        description: '首屏布局检查使用的标准桌面窗口尺寸。',
        type: 'select',
        defaultValue: '1440x900',
        options: [
          { value: '1440x900', label: '1440 × 900（标准桌面）' },
          { value: '1280x800', label: '1280 × 800（笔记本视口）' },
        ],
      },
      {
        key: 'fail_on_console_error',
        label: '控制台报错即判定失败',
        description: '出现未捕获 JS 异常或 React Hydration / 渲染错误时立即标记高危缺陷。',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    examplePrompt:
      '使用 Browser Inspector 检查本地 3000 端口页面：验证搜索过滤、表单空值校验错误提示与移动端抽屉菜单，并输出缺陷清单。',
  },
  {
    id: 'test-first-architect',
    slug: 'test-first-architect',
    name: 'Test-First Architect',
    subtitle: '纯逻辑解耦与单元测试驱动',
    category: '工程架构',
    author: 'Engineering Core',
    version: '1.5.0',
    updatedAt: '2026-11-15',
    isBuiltIn: true,
    summary:
      '强制将核心状态机、数据过滤、权限判定与格式化逻辑剥离出 UI 组件，构建零浏览器依赖的毫秒级单元测试保护网。',
    whenToUse:
      '实现包含复杂计算、筛选排序、表单验证、规则引擎或状态机转换的模块时启用。',
    triggers: ['单元测试', '逻辑解耦', 'node:test', '回归测试', '状态机'],
    phases: [
      {
        id: 'tf-1',
        title: '边界识别与模块拆分',
        objective: '把纯函数计算与副作用渲染分离，输出无 DOM 依赖的领域逻辑模块。',
        deliverable: '类型完备的纯函数接口定义',
        gate: '模块可直接被 Node 运行时导入而无需 jsdom',
      },
      {
        id: 'tf-2',
        title: '确定性测试编写',
        objective: '针对正常流、空值输入、非法边界与幂等性编写可重复断言。',
        deliverable: '同级 *.test.ts 测试文件',
        gate: '所有断言在 1 秒内全部通过',
      },
    ],
    rules: [
      {
        id: 'tf-r1',
        kind: 'must',
        text: '测试文件与源码保持一致的相对导入风格，避免修改业务导入路径迁就测试工具。',
      },
      {
        id: 'tf-r2',
        kind: 'never',
        text: '严禁跳过失败断言或通过放宽期望值掩盖真实边界缺陷。',
      },
    ],
    params: [
      {
        key: 'runner',
        label: '测试运行器',
        description: '默认使用的本地单元测试执行框架。',
        type: 'select',
        defaultValue: 'node-test',
        options: [
          { value: 'node-test', label: 'Node 内置 node:test + tsx（零依赖）' },
          { value: 'vitest', label: 'Vitest（适合大型套件）' },
        ],
      },
      {
        key: 'cover_edge_cases',
        label: '强制边界用例覆盖',
        description: '每个公开函数至少包含 1 个空值/非法输入测试断言。',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    examplePrompt:
      '启用 Test-First Architect，将折扣计算与库存扣减规则抽离为纯模块，并编写覆盖负数、超卖与并发重试边界的 node:test 用例。',
  },
  {
    id: 'security-baseline',
    slug: 'security-baseline',
    name: 'Security Baseline',
    subtitle: '安全编码与权限边界审查',
    category: '安全合规',
    author: 'AppSec Guild',
    version: '1.4.1',
    updatedAt: '2026-11-12',
    isBuiltIn: true,
    summary:
      '默认开启的安全编码基线：杜绝硬编码密钥、强制参数化查询与输入校验、避免原始 HTML 注入，并在服务端执行严格的鉴权与资源归属校验。',
    whenToUse:
      '新增后端 API 路由、鉴权流程、数据库读写、支付回调或渲染外部用户输入内容时启用。',
    triggers: ['安全审计', '权限校验', '防注入', '密钥管理', 'XSS 防护'],
    phases: [
      {
        id: 'sb-1',
        title: '凭据与配置体检',
        objective: '核查所有敏感密钥仅存在于服务端环境变量，前端包不泄露私密凭据。',
        deliverable: '脱敏的 .env.example 与环境边界说明',
        gate: '源码中零硬编码 Token、私钥或数据库密码',
      },
      {
        id: 'sb-2',
        title: '输入校验与输出转义',
        objective: '为所有外部输入建立白名单 Schema 校验，确保 SQL 参数化与安全模板绑定。',
        deliverable: '结构化输入校验层与安全渲染检查表',
        gate: '无字符串拼接 SQL，无未经净化的 dangerouslySetInnerHTML',
      },
    ],
    rules: [
      {
        id: 'sb-r1',
        kind: 'must',
        text: '所有涉及用户私有数据的接口必须在服务端独立验证会话身份与资源归属权。',
      },
      {
        id: 'sb-r2',
        kind: 'never',
        text: '严禁信任来自客户端请求体中的 userId / role 字段作为权限判断依据。',
      },
    ],
    params: [
      {
        key: 'audit_level',
        label: '安全审计级别',
        description: '控制输入校验与依赖审查的严格程度。',
        type: 'select',
        defaultValue: 'strict',
        options: [
          { value: 'standard', label: '标准基线（OWASP Top 10 核心项）' },
          { value: 'strict', label: '严格模式（含速率限制与最小权限审计）' },
        ],
      },
      {
        key: 'enforce_server_auth',
        label: '强制服务端鉴权核验',
        description: '要求所有写操作路由均显式声明鉴权中间件。',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    examplePrompt:
      '按 Security Baseline 审查当前 /api 路由与前端表单渲染逻辑，修补任何潜在越权、未校验参数与敏感信息回显问题。',
  },
  {
    id: 'api-contract-designer',
    slug: 'api-contract-designer',
    name: 'API Contract Designer',
    subtitle: '前后端接口契约与状态建模',
    category: '工程架构',
    author: 'Platform Arch',
    version: '1.2.4',
    updatedAt: '2026-11-10',
    isBuiltIn: true,
    summary:
      '以契约先行的方式定义 REST/JSON 数据结构、可区分错误码与前端异步状态机（idle / loading / success / error），避免前后端字段漂移。',
    whenToUse:
      '设计全栈接口、集成第三方服务或梳理复杂前端数据流与错误恢复机制时启用。',
    triggers: ['接口设计', 'API 契约', 'TypeScript 类型', '错误处理', '状态机'],
    phases: [
      {
        id: 'ac-1',
        title: '共享类型与错误模型',
        objective: '定义请求参数、响应载荷与标准化错误码，区分可重试错误与校验错误。',
        deliverable: '单一事实来源的 TypeScript 契约文件',
        gate: '前端与后端直接复用同一套接口类型定义',
      },
      {
        id: 'ac-2',
        title: '幂等性与降级策略',
        objective: '为写操作设计幂等键与超时重试上限，并提供清晰的用户可读错误反馈。',
        deliverable: '包含加载态与重试按钮的端到端请求封装',
        gate: '网络失败时界面可优雅恢复且不丢失用户输入',
      },
    ],
    rules: [
      {
        id: 'ac-r1',
        kind: 'must',
        text: '所有异步操作须显式建模加载、成功、空数据与错误四种视图状态。',
      },
      {
        id: 'ac-r2',
        kind: 'never',
        text: '严禁使用吞掉异常的空 catch 块导致用户点击无响应。',
      },
    ],
    params: [
      {
        key: 'error_format',
        label: '错误响应格式',
        description: '选择后端返回异常信息的统一数据结构。',
        type: 'select',
        defaultValue: 'rfc-7807',
        options: [
          { value: 'rfc-7807', label: 'RFC 7807 Problem Details' },
          { value: 'envelope', label: '标准 Envelope ({ code, message, details })' },
        ],
      },
      {
        key: 'retry_limit',
        label: '幂等请求自动重试上限',
        description: '仅针对 GET 与带幂等键的临时网络超时生效。',
        type: 'number',
        defaultValue: 2,
        min: 0,
        max: 5,
        unit: '次',
      },
    ],
    examplePrompt:
      '启用 API Contract Designer 设计批量导入任务的异步轮询接口契约，输出前后端共享类型与错误重试状态机。',
  },
  {
    id: 'performance-profiler',
    slug: 'performance-profiler',
    name: 'Performance Profiler',
    subtitle: '渲染性能与交互延迟预算',
    category: '质量验证',
    author: 'Web Vitals Lab',
    version: '1.1.8',
    updatedAt: '2026-11-08',
    isBuiltIn: true,
    summary:
      '守护流畅交互体验的性能规范：控制微交互在 200ms 内完成、仅动画化合成层属性（transform / opacity），杜绝高频重渲染与主线程阻塞。',
    whenToUse:
      '构建大型列表、实时画布、数据可视化仪表盘或排查页面掉帧卡顿问题时启用。',
    triggers: ['性能优化', '帧率', '卡顿排查', '合成层动画', '渲染预算'],
    phases: [
      {
        id: 'pp-1',
        title: '热路径识别',
        objective: '定位高频触发的事件循环、重排属性与不必要的整树重渲染。',
        deliverable: '渲染瓶颈与状态粒度拆分清单',
        gate: '高频更新状态与静态容器完成隔离',
      },
      {
        id: 'pp-2',
        title: '合成层优化与验证',
        objective: '将几何位移动画替换为 transform，结合 prefers-reduced-motion 保障无障碍体验。',
        deliverable: '零强制同步布局（Layout Thrashing）的优化代码',
        gate: '常规交互响应稳定低于设定毫秒预算',
      },
    ],
    rules: [
      {
        id: 'pp-r1',
        kind: 'must',
        text: '悬停与滚动动效仅操作 transform、opacity 或 filter 等合成层属性。',
      },
      {
        id: 'pp-r2',
        kind: 'never',
        text: '严禁在 requestAnimationFrame 中以 60Hz 频率直接调用 React setState。',
      },
    ],
    params: [
      {
        key: 'interaction_budget_ms',
        label: '交互延迟预算',
        description: '按钮点击、切换标签与筛选列表的最大响应时长目标。',
        type: 'number',
        defaultValue: 200,
        min: 50,
        max: 300,
        unit: 'ms',
      },
      {
        key: 'compositor_only',
        label: '仅允许合成层动画',
        description: '禁止对 width、height、top、left 与 margin 施加过渡动画。',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    examplePrompt:
      '使用 Performance Profiler 优化千行日志检索表格的筛选与滚动性能，消除输入卡顿并满足 200ms 交互预算。',
  },
  {
    id: 'release-checklist',
    slug: 'release-checklist',
    name: 'Release Checklist',
    subtitle: '发布前全量巡检与回滚预案',
    category: '交付运维',
    author: 'Release Eng',
    version: '1.3.2',
    updatedAt: '2026-11-05',
    isBuiltIn: true,
    summary:
      '代码交付前的最后一道质量防线：统筹 TypeScript 类型检查、ESLint 静态扫描、生产包构建验证与环境变量核对，确保交付物开箱即用。',
    whenToUse:
      '准备合并主分支、打包上线、发布版本或做交付前终检时启用。',
    triggers: ['发布检查', '构建校验', 'lint', '上线清单', '交付终检'],
    phases: [
      {
        id: 'rc-1',
        title: '静态分析与构建门禁',
        objective: '并行执行编译构建与静态代码检查，清零未定义引用、未使用导出与类型冲突。',
        deliverable: '零错误构建产物与 Lint 报告',
        gate: 'npm run build 与 npm run lint 双双通过',
      },
      {
        id: 'rc-2',
        title: '环境配置与交付摘要',
        objective: '核对环境变量模板、启动脚本与已知边界限制，输出简洁的发布说明。',
        deliverable: '可复现启动指引与变更摘要',
        gate: '无未记录的必需环境变量或缺失依赖',
      },
    ],
    rules: [
      {
        id: 'rc-r1',
        kind: 'must',
        text: '交付前最后一次构建与 Lint 必须在所有代码编辑完成后执行。',
      },
      {
        id: 'rc-r2',
        kind: 'never',
        text: '严禁带着未解决的构建告警或残缺依赖宣称任务完成。',
      },
    ],
    params: [
      {
        key: 'zero_lint_warnings',
        label: '要求零 Lint 告警',
        description: '除语法错误外，将静态检查告警也纳入发布阻断条件。',
        type: 'boolean',
        defaultValue: true,
      },
      {
        key: 'include_rollback_plan',
        label: '附带回滚步骤清单',
        description: '在发布摘要中自动附带配置与版本回退检查项。',
        type: 'boolean',
        defaultValue: false,
      },
    ],
    examplePrompt:
      '执行 Release Checklist 终检：并行跑完类型编译与 Lint 扫描，核对 .env.example 后输出简洁的上线核对结果。',
  },
];
