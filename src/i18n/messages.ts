import type { SkillCategory } from '../types/skill';

export type Locale = 'zh' | 'en';

export const CATEGORY_LABELS: Record<Locale, Record<SkillCategory, string>> = {
  zh: {
    核心模式: '核心模式',
    质量验证: '质量验证',
    工程架构: '工程架构',
    设计系统: '设计系统',
    安全合规: '安全合规',
    交付运维: '交付运维',
  },
  en: {
    核心模式: 'Core Modes',
    质量验证: 'Verification & QA',
    工程架构: 'Architecture',
    设计系统: 'Design Systems',
    安全合规: 'Security',
    交付运维: 'Release & Ops',
  },
};

export interface Messages {
  docTitle: string;
  languageLabel: string;
  sidebar: {
    closeNavAria: string;
    openNavAria: string;
    workspaceViews: string;
    allSkills: string;
    maxModeSpotlight: string;
    enabledSkills: string;
    customSkills: string;
    filterByDomain: string;
    allDomains: string;
    activeBundleLabel: string;
    enabledCountSuffix: (count: number) => string;
    exportBundle: string;
  };
  topbar: {
    breadcrumbNavAria: string;
    directory: string;
    maxModeTopic: string;
    enabledSkills: string;
    customSkills: string;
    newSkill: string;
  };
  spotlight: {
    kickerFeatured: string;
    kickerBuiltIn: string;
    statusEnabled: string;
    statusDisabled: string;
    metricPhases: string;
    metricPhasesValue: (count: number) => string;
    metricMaxRounds: string;
    metricMaxRoundsValue: (count: number | string) => string;
    metricViewport: string;
    viewportDesktopOnly: string;
    viewportResponsiveMatrix: string;
    viewportDesktopAndMobile: string;
    ctaConfigure: string;
    ctaEnabled: string;
    ctaEnable: string;
    ctaDisableAria: string;
    ctaEnableAria: string;
    ctaViewMarkdown: string;
    pipelineTitle: string;
    pipelineHint: string;
    gatePrefix: string;
  };
  directory: {
    headingAll: string;
    headingEnabled: string;
    headingCustom: string;
    headingCategory: (catLabel: string) => string;
    subtitleWithSpotlight: (total: number, rest: number, enabled: number) => string;
    subtitleStandard: (matched: number, enabled: number) => string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearchAria: string;
    sortGroupAria: string;
    sortRecommended: string;
    sortEnabledFirst: string;
    sortName: string;
    emptyCustomTitle: string;
    emptyCustomDesc: string;
    emptyCustomCta: string;
    emptySearchTitle: string;
    emptySearchDesc: string;
    emptySearchCta: string;
  };
  card: {
    builtIn: string;
    custom: string;
    modifiedParams: (count: number) => string;
    enabled: string;
    enable: string;
    disableAria: (name: string) => string;
    enableAria: (name: string) => string;
    triggersPrefix: string;
    footerMeta: (phases: number, params: number) => string;
    inspectButton: string;
    inspectAria: (name: string) => string;
  };
  detail: {
    backToDirectory: string;
    updatedAt: (date: string) => string;
    enabledInWorkspace: string;
    enableThisSkill: string;
    duplicateToCustom: string;
    deleteButton: string;
    deleteAria: (name: string) => string;
    tabsAria: string;
    tabOverview: string;
    tabConfig: string;
    tabMarkdown: string;
    triggersPrefix: string;
    whenToUseTitle: string;
    examplePromptLabel: string;
    copiedPrompt: string;
    copyPrompt: string;
    phasesTitle: string;
    phasesCount: (count: number) => string;
    deliverablePrefix: string;
    gatePrefix: string;
    mustRulesTitle: string;
    neverRulesTitle: string;
    configTitle: string;
    configDesc: string;
    resetDefaults: string;
    switchOn: string;
    switchOff: string;
    decreaseAria: (label: string) => string;
    increaseAria: (label: string) => string;
    configFooterHint: string;
    previewMarkdownCta: string;
    markdownSubtitle: string;
    copiedMarkdown: string;
    copyMarkdown: string;
    downloadMarkdown: string;
  };
  createModal: {
    title: string;
    subtitle: string;
    closeAria: string;
    nameLabel: string;
    namePlaceholder: string;
    slugLabel: string;
    slugPlaceholder: string;
    subtitleLabel: string;
    subtitlePlaceholder: string;
    categoryLabel: string;
    summaryLabel: string;
    summaryPlaceholder: string;
    triggersLabel: string;
    triggersPlaceholder: string;
    phasesTitle: string;
    phasesSubtitle: string;
    addPhase: string;
    phaseIndex: (num: string) => string;
    removePhase: string;
    removePhaseAria: (idx: number) => string;
    phaseTitleLabel: string;
    phaseTitlePlaceholder: string;
    phaseGateLabel: string;
    phaseGatePlaceholder: string;
    phaseObjectiveLabel: string;
    phaseObjectivePlaceholder: string;
    mustRulesLabel: string;
    mustRulesPlaceholder: string;
    neverRulesLabel: string;
    neverRulesPlaceholder: string;
    cancel: string;
    submit: string;
  };
  bundleModal: {
    title: string;
    subtitle: (count: number) => string;
    closeAria: string;
    tabAgentsMd: string;
    tabJson: string;
    copied: string;
    copyContent: string;
    downloadFile: (filename: string) => string;
    includedListLabel: string;
    removeFromBundle: string;
    removeFromBundleAria: (name: string) => string;
    emptyTitle: string;
    emptyDesc: string;
    previewLabel: (filename: string) => string;
  };
  notices: {
    disabled: (name: string) => string;
    enabled: (name: string) => string;
    resetDefaults: string;
    createdCustom: (name: string) => string;
    duplicated: (name: string) => string;
    deletedCustom: (name: string) => string;
    closeNoticeAria: string;
  };
  validation: {
    nameTooShort: string;
    slugRequired: string;
    slugInvalid: string;
    slugTaken: (slug: string) => string;
    summaryTooShort: string;
    phasesRequired: string;
  };
  markdown: {
    whenToUseHeading: string;
    activeConfigHeading: string;
    enabledTrue: string;
    enabledFalse: string;
    phasesHeading: string;
    objectiveLabel: string;
    deliverableLabel: string;
    gateLabel: string;
    rulesHeading: string;
    mustHeading: string;
    neverHeading: string;
    exampleHeading: string;
    bundleIntro: (count: number) => string;
    bundleEmpty: string;
    bundleListHeading: string;
    bundleTriggers: string;
    bundleOverrides: string;
    customSubtitleFallback: string;
    customDeliverableFallback: string;
    customGateFallback: string;
    customStrictParamLabel: string;
    customStrictParamDesc: string;
    customExamplePrompt: (name: string) => string;
    duplicateSuffix: string;
  };
}

export const MESSAGES: Record<Locale, Messages> = {
  zh: {
    docTitle: 'Skill Hub — Agent 技能中枢与 Max Mode 工作台',
    languageLabel: '界面语言',
    sidebar: {
      closeNavAria: '关闭侧边导航',
      openNavAria: '打开导航菜单',
      workspaceViews: '工作台视图',
      allSkills: '全部技能',
      maxModeSpotlight: 'Max Mode 专题',
      enabledSkills: '已启用技能',
      customSkills: '自定义技能',
      filterByDomain: '按领域筛选',
      allDomains: '全部领域',
      activeBundleLabel: '当前工作区技能包',
      enabledCountSuffix: (count) => `${count} 项已启用`,
      exportBundle: '导出技能包',
    },
    topbar: {
      breadcrumbNavAria: '面包屑导航',
      directory: '技能目录',
      maxModeTopic: 'Max Mode 专题',
      enabledSkills: '已启用技能',
      customSkills: '自定义技能',
      newSkill: '新建 Skill',
    },
    spotlight: {
      kickerFeatured: '核心模式推荐',
      kickerBuiltIn: '默认内置技能',
      statusEnabled: '当前已在工作区启用',
      statusDisabled: '当前未启用',
      metricPhases: '闭环阶段',
      metricPhasesValue: (count) => `${count} 步`,
      metricMaxRounds: '最大验证轮次',
      metricMaxRoundsValue: (count) => `${count} 轮`,
      metricViewport: '视口覆盖',
      viewportDesktopOnly: '仅桌面端',
      viewportResponsiveMatrix: '全响应式矩阵',
      viewportDesktopAndMobile: '桌面 + 移动端',
      ctaConfigure: '配置并查看 Max Mode',
      ctaEnabled: '已启用',
      ctaEnable: '启用此 Skill',
      ctaDisableAria: '停用 Max Mode',
      ctaEnableAria: '启用 Max Mode',
      ctaViewMarkdown: '查看 SKILL.md',
      pipelineTitle: '闭环执行流水线预览',
      pipelineHint: '点击阶段查看门禁',
      gatePrefix: '通过门禁：',
    },
    directory: {
      headingAll: '内置与工作区技能目录',
      headingEnabled: '已启用技能',
      headingCustom: '自定义技能',
      headingCategory: (catLabel) => `${catLabel} 领域技能`,
      subtitleWithSpotlight: (total, rest, enabled) =>
        `共 ${total} 项技能（Max Mode 已置顶展示，以下为其余 ${rest} 项） · 已启用 ${enabled} 项`,
      subtitleStandard: (matched, enabled) =>
        `共 ${matched} 项匹配技能 · 当前工作区已启用 ${enabled} 项`,
      searchLabel: '搜索技能',
      searchPlaceholder: '搜索名称、Slug 或触发词...',
      clearSearchAria: '清空搜索关键词',
      sortGroupAria: '排序方式',
      sortRecommended: '推荐',
      sortEnabledFirst: '已启用优先',
      sortName: '按名称',
      emptyCustomTitle: '尚未创建自定义 Skill',
      emptyCustomDesc:
        '你可以从零定义团队专属执行流，也可以在 Max Mode 等内置技能详情页点击「复刻为自定义」快速改造。',
      emptyCustomCta: '创建第一个自定义 Skill',
      emptySearchTitle: '未找到匹配的技能',
      emptySearchDesc: '当前搜索词或领域筛选条件下没有符合的技能记录。',
      emptySearchCta: '重置筛选条件',
    },
    card: {
      builtIn: '官方默认',
      custom: '自定义',
      modifiedParams: (count) => `已调整 ${count} 项参数`,
      enabled: '已启用',
      enable: '启用',
      disableAria: (name) => `停用 ${name}`,
      enableAria: (name) => `启用 ${name}`,
      triggersPrefix: '触发词：',
      footerMeta: (phases, params) => `${phases} 阶段 · ${params} 参数`,
      inspectButton: '详情与配置',
      inspectAria: (name) => `查看 ${name} 详情与配置`,
    },
    detail: {
      backToDirectory: '返回技能目录',
      updatedAt: (date) => `更新于 ${date}`,
      enabledInWorkspace: '已在工作区启用',
      enableThisSkill: '启用此 Skill',
      duplicateToCustom: '复刻为自定义',
      deleteButton: '删除',
      deleteAria: (name) => `删除自定义技能 ${name}`,
      tabsAria: '技能详情标签页',
      tabOverview: '执行流程与规则',
      tabConfig: '参数配置',
      tabMarkdown: 'SKILL.md 源码',
      triggersPrefix: '触发词：',
      whenToUseTitle: '触发条件与适用场景',
      examplePromptLabel: '典型调用提示词示例',
      copiedPrompt: '已复制示例',
      copyPrompt: '复制提示词',
      phasesTitle: '标准执行阶段',
      phasesCount: (count) => `共 ${count} 个阶段`,
      deliverablePrefix: '阶段产出：',
      gatePrefix: '通过门禁：',
      mustRulesTitle: '必须遵守的纪律',
      neverRulesTitle: '严禁触碰的红线',
      configTitle: '实时参数配置',
      configDesc:
        '调整以下参数会自动持久化到本地，并实时同步更新生成的 SKILL.md 源码与技能包清单。',
      resetDefaults: '恢复默认配置',
      switchOn: '已开启',
      switchOff: '已关闭',
      decreaseAria: (label) => `减少 ${label}`,
      increaseAria: (label) => `增加 ${label}`,
      configFooterHint: '配置更改即时生效，点击右侧可直接查看或下载最新 SKILL.md',
      previewMarkdownCta: '预览生成的 SKILL.md',
      markdownSubtitle: '可直接放入项目根目录或 Agent Skills 目录的完整声明文件',
      copiedMarkdown: '已复制 SKILL.md',
      copyMarkdown: '复制源码',
      downloadMarkdown: '下载 SKILL.md',
    },
    createModal: {
      title: '新建自定义 Skill',
      subtitle: '定义专属执行阶段与约束规则，自动生成标准 SKILL.md 规范',
      closeAria: '关闭新建弹窗',
      nameLabel: '技能名称 *',
      namePlaceholder: '例如：Code Review Gate',
      slugLabel: '唯一 Slug 标识 *',
      slugPlaceholder: '例如：code-review-gate',
      subtitleLabel: '副标题',
      subtitlePlaceholder: '例如：合并前代码质量门禁',
      categoryLabel: '所属领域',
      summaryLabel: '技能简介 *',
      summaryPlaceholder:
        '简明描述该技能解决的问题、核心执行机制与预期产出（至少 10 个字）...',
      triggersLabel: '触发关键词（以逗号分隔）',
      triggersPlaceholder: '例如：代码评审, PR 检查, 合并门禁',
      phasesTitle: '执行阶段定义 *',
      phasesSubtitle: '至少填写 1 个包含阶段标题与目标的步骤',
      addPhase: '添加阶段',
      phaseIndex: (num) => `阶段 ${num}`,
      removePhase: '移除',
      removePhaseAria: (idx) => `移除阶段 ${idx}`,
      phaseTitleLabel: '阶段标题 *',
      phaseTitlePlaceholder: '例如：变更影响分析',
      phaseGateLabel: '通过门禁',
      phaseGatePlaceholder: '例如：零高危缺陷与类型错误',
      phaseObjectiveLabel: '阶段目标 *',
      phaseObjectivePlaceholder: '描述该阶段必须完成的核心工作内容',
      mustRulesLabel: '必须遵守规则（每行一条）',
      mustRulesPlaceholder: '例如：所有公开接口须提供类型定义',
      neverRulesLabel: '严禁行为红线（每行一条）',
      neverRulesPlaceholder: '例如：严禁保留未清理的调试日志',
      cancel: '取消',
      submit: '创建技能',
    },
    bundleModal: {
      title: '导出工作区技能包',
      subtitle: (count) => `已打包 ${count} 项启用技能及其当前生效参数`,
      closeAria: '关闭导出弹窗',
      tabAgentsMd: 'AGENTS.md 合并规范',
      tabJson: 'skills-manifest.json',
      copied: '已复制内容',
      copyContent: '复制内容',
      downloadFile: (filename) => `下载 ${filename}`,
      includedListLabel: '包含的技能（点击右侧可从当前导出包中移除）',
      removeFromBundle: '移出',
      removeFromBundleAria: (name) => `从启用列表中移出 ${name}`,
      emptyTitle: '当前尚未启用任何 Skill',
      emptyDesc:
        '返回技能目录开启至少一项技能（例如 Max Mode），即可在此一键打包导出。',
      previewLabel: (filename) => `输出预览（${filename}）`,
    },
    notices: {
      disabled: (name) => `已停用 ${name}`,
      enabled: (name) => `已在当前工作区启用 ${name}`,
      resetDefaults: '已恢复该 Skill 的默认参数配置',
      createdCustom: (name) => `已创建并启用自定义 Skill：${name}`,
      duplicated: (name) => `已基于 ${name} 复刻自定义副本`,
      deletedCustom: (name) => `已删除自定义 Skill：${name}`,
      closeNoticeAria: '关闭提示',
    },
    validation: {
      nameTooShort: '请输入至少 2 个字符的技能名称。',
      slugRequired: '请输入唯一的英文 Slug 标识（例如 code-review-gate）。',
      slugInvalid:
        'Slug 仅支持小写字母、数字和连字符，且不能以连字符开头或结尾。',
      slugTaken: (slug) => `标识 "${slug}" 已被占用，请更换一个唯一 Slug。`,
      summaryTooShort: '请填写至少 10 个字的技能简介，清晰说明核心能力。',
      phasesRequired: '请至少填写 1 个包含标题与目标的完整执行阶段。',
    },
    markdown: {
      whenToUseHeading: '适用场景',
      activeConfigHeading: '当前生效配置',
      enabledTrue: '已开启 (true)',
      enabledFalse: '已关闭 (false)',
      phasesHeading: '执行阶段',
      objectiveLabel: '目标',
      deliverableLabel: '产出',
      gateLabel: '门禁',
      rulesHeading: '约束与纪律',
      mustHeading: '必须遵守',
      neverHeading: '严禁行为',
      exampleHeading: '调用示例',
      bundleIntro: (count) =>
        `当前工作区已激活 ${count} 项技能。开始任务前请根据触发条件读取对应技能规范并严格执行。`,
      bundleEmpty: '_当前尚未启用任何技能，请在 Skill Hub 中至少启用一项技能。_',
      bundleListHeading: '已激活技能清单',
      bundleTriggers: '触发词',
      bundleOverrides: '参数覆盖',
      customSubtitleFallback: '自定义工作流技能',
      customDeliverableFallback: '阶段检查记录',
      customGateFallback: '人工或自动化核验通过',
      customStrictParamLabel: '严格门禁模式',
      customStrictParamDesc: '开启后要求每个阶段的门禁条件全部满足再进入下一步。',
      customExamplePrompt: (name) =>
        `请启用 ${name} 技能，严格按照既定执行阶段完成当前任务。`,
      duplicateSuffix: '(自定义副本)',
    },
  },
  en: {
    docTitle: 'Skill Hub — Agent Skills Directory & Max Mode Workbench',
    languageLabel: 'Language',
    sidebar: {
      closeNavAria: 'Close navigation sidebar',
      openNavAria: 'Open navigation menu',
      workspaceViews: 'Workspace Views',
      allSkills: 'All Skills',
      maxModeSpotlight: 'Max Mode Spotlight',
      enabledSkills: 'Enabled Skills',
      customSkills: 'Custom Skills',
      filterByDomain: 'Filter by Domain',
      allDomains: 'All Domains',
      activeBundleLabel: 'Workspace Skill Bundle',
      enabledCountSuffix: (count) => `${count} enabled`,
      exportBundle: 'Export Bundle',
    },
    topbar: {
      breadcrumbNavAria: 'Breadcrumb navigation',
      directory: 'Directory',
      maxModeTopic: 'Max Mode Spotlight',
      enabledSkills: 'Enabled Skills',
      customSkills: 'Custom Skills',
      newSkill: 'New Skill',
    },
    spotlight: {
      kickerFeatured: 'Featured Core Mode',
      kickerBuiltIn: 'Built-in Default Skill',
      statusEnabled: 'Active in workspace',
      statusDisabled: 'Not enabled',
      metricPhases: 'Loop Phases',
      metricPhasesValue: (count) => `${count} steps`,
      metricMaxRounds: 'Max Audit Rounds',
      metricMaxRoundsValue: (count) => `${count} rounds`,
      metricViewport: 'Viewport Scope',
      viewportDesktopOnly: 'Desktop only',
      viewportResponsiveMatrix: 'Full matrix',
      viewportDesktopAndMobile: 'Desktop + Mobile',
      ctaConfigure: 'Configure & Inspect Max Mode',
      ctaEnabled: 'Enabled',
      ctaEnable: 'Enable Skill',
      ctaDisableAria: 'Disable Max Mode',
      ctaEnableAria: 'Enable Max Mode',
      ctaViewMarkdown: 'View SKILL.md',
      pipelineTitle: 'Verification Loop Preview',
      pipelineHint: 'Select a phase to inspect gate',
      gatePrefix: 'Exit Gate: ',
    },
    directory: {
      headingAll: 'Built-in & Workspace Skills',
      headingEnabled: 'Enabled Skills',
      headingCustom: 'Custom Skills',
      headingCategory: (catLabel) => `${catLabel} Skills`,
      subtitleWithSpotlight: (total, rest, enabled) =>
        `${total} skills total (Max Mode pinned above, ${rest} more below) · ${enabled} enabled`,
      subtitleStandard: (matched, enabled) =>
        `${matched} matching skills · ${enabled} enabled in workspace`,
      searchLabel: 'Search skills',
      searchPlaceholder: 'Search by name, slug, or trigger...',
      clearSearchAria: 'Clear search query',
      sortGroupAria: 'Sort skills',
      sortRecommended: 'Recommended',
      sortEnabledFirst: 'Enabled first',
      sortName: 'Name',
      emptyCustomTitle: 'No custom skills yet',
      emptyCustomDesc:
        'Create a custom workflow from scratch, or open any built-in skill like Max Mode and click "Fork as Custom".',
      emptyCustomCta: 'Create First Custom Skill',
      emptySearchTitle: 'No matching skills found',
      emptySearchDesc:
        'Try adjusting your search keywords or clearing the current domain filter.',
      emptySearchCta: 'Reset Filters',
    },
    card: {
      builtIn: 'Built-in',
      custom: 'Custom',
      modifiedParams: (count) => `${count} modified`,
      enabled: 'Enabled',
      enable: 'Enable',
      disableAria: (name) => `Disable ${name}`,
      enableAria: (name) => `Enable ${name}`,
      triggersPrefix: 'Triggers: ',
      footerMeta: (phases, params) => `${phases} phases · ${params} params`,
      inspectButton: 'Inspect & Configure',
      inspectAria: (name) => `Inspect and configure ${name}`,
    },
    detail: {
      backToDirectory: 'Back to Directory',
      updatedAt: (date) => `Updated ${date}`,
      enabledInWorkspace: 'Enabled in Workspace',
      enableThisSkill: 'Enable Skill',
      duplicateToCustom: 'Fork as Custom',
      deleteButton: 'Delete',
      deleteAria: (name) => `Delete custom skill ${name}`,
      tabsAria: 'Skill detail tabs',
      tabOverview: 'Workflow & Rules',
      tabConfig: 'Parameters',
      tabMarkdown: 'SKILL.md Source',
      triggersPrefix: 'Triggers: ',
      whenToUseTitle: 'Triggers & When to Use',
      examplePromptLabel: 'Example Invocation Prompt',
      copiedPrompt: 'Copied Prompt',
      copyPrompt: 'Copy Prompt',
      phasesTitle: 'Execution Phases',
      phasesCount: (count) => `${count} phases total`,
      deliverablePrefix: 'Deliverable: ',
      gatePrefix: 'Exit Gate: ',
      mustRulesTitle: 'Mandatory Discipline',
      neverRulesTitle: 'Strict Prohibitions',
      configTitle: 'Live Parameter Configuration',
      configDesc:
        'Changes persist automatically to local storage and immediately regenerate SKILL.md and your exported bundle.',
      resetDefaults: 'Reset Defaults',
      switchOn: 'Enabled',
      switchOff: 'Disabled',
      decreaseAria: (label) => `Decrease ${label}`,
      increaseAria: (label) => `Increase ${label}`,
      configFooterHint:
        'Updates apply immediately. Preview or download the updated SKILL.md anytime.',
      previewMarkdownCta: 'Preview SKILL.md',
      markdownSubtitle:
        'Spec-compliant declaration ready for your repository or Agent Skills directory',
      copiedMarkdown: 'Copied SKILL.md',
      copyMarkdown: 'Copy Source',
      downloadMarkdown: 'Download SKILL.md',
    },
    createModal: {
      title: 'Create Custom Skill',
      subtitle:
        'Define execution phases and guardrails to generate a portable SKILL.md spec',
      closeAria: 'Close create skill modal',
      nameLabel: 'Skill Name *',
      namePlaceholder: 'e.g. Code Review Gate',
      slugLabel: 'Unique Slug *',
      slugPlaceholder: 'e.g. code-review-gate',
      subtitleLabel: 'Subtitle',
      subtitlePlaceholder: 'e.g. Pre-merge code quality gate',
      categoryLabel: 'Domain Category',
      summaryLabel: 'Summary *',
      summaryPlaceholder:
        'Briefly describe what this skill enforces, its core mechanism, and expected outcome (min 10 chars)...',
      triggersLabel: 'Trigger Keywords (comma-separated)',
      triggersPlaceholder: 'e.g. code review, PR gate, merge check',
      phasesTitle: 'Execution Phases *',
      phasesSubtitle: 'Provide at least 1 phase with both a title and an objective',
      addPhase: 'Add Phase',
      phaseIndex: (num) => `Phase ${num}`,
      removePhase: 'Remove',
      removePhaseAria: (idx) => `Remove phase ${idx}`,
      phaseTitleLabel: 'Phase Title *',
      phaseTitlePlaceholder: 'e.g. Change Impact Analysis',
      phaseGateLabel: 'Exit Gate',
      phaseGatePlaceholder: 'e.g. Zero high-severity issues or type errors',
      phaseObjectiveLabel: 'Phase Objective *',
      phaseObjectivePlaceholder:
        'Describe the core work required to complete this phase',
      mustRulesLabel: 'Must-Follow Rules (one per line)',
      mustRulesPlaceholder: 'e.g. Export explicit TypeScript types for public APIs',
      neverRulesLabel: 'Prohibited Actions (one per line)',
      neverRulesPlaceholder: 'e.g. Never leave temporary debug logs in commits',
      cancel: 'Cancel',
      submit: 'Create Skill',
    },
    bundleModal: {
      title: 'Export Workspace Skill Bundle',
      subtitle: (count) =>
        `Packaging ${count} enabled skill${count === 1 ? '' : 's'} with active parameter overrides`,
      closeAria: 'Close export modal',
      tabAgentsMd: 'AGENTS.md Combined Spec',
      tabJson: 'skills-manifest.json',
      copied: 'Copied Output',
      copyContent: 'Copy Output',
      downloadFile: (filename) => `Download ${filename}`,
      includedListLabel: 'Included skills (click Remove to exclude from bundle)',
      removeFromBundle: 'Remove',
      removeFromBundleAria: (name) => `Remove ${name} from enabled skills`,
      emptyTitle: 'No skills enabled yet',
      emptyDesc:
        'Enable at least one skill (such as Max Mode) from the directory to export your workspace bundle.',
      previewLabel: (filename) => `Output Preview (${filename})`,
    },
    notices: {
      disabled: (name) => `Disabled ${name}`,
      enabled: (name) => `Enabled ${name} in workspace`,
      resetDefaults: 'Restored default parameters for this skill',
      createdCustom: (name) => `Created and enabled custom skill: ${name}`,
      duplicated: (name) => `Forked custom copy from ${name}`,
      deletedCustom: (name) => `Deleted custom skill: ${name}`,
      closeNoticeAria: 'Dismiss notification',
    },
    validation: {
      nameTooShort: 'Please enter a skill name with at least 2 characters.',
      slugRequired: 'Please enter a unique lowercase slug (e.g. code-review-gate).',
      slugInvalid:
        'Slug may only contain lowercase letters, numbers, and hyphens, without leading or trailing hyphens.',
      slugTaken: (slug) =>
        `Slug "${slug}" is already in use. Please choose a unique identifier.`,
      summaryTooShort:
        'Please provide a summary of at least 10 characters explaining the skill.',
      phasesRequired:
        'Please include at least 1 execution phase with both a title and an objective.',
    },
    markdown: {
      whenToUseHeading: 'When to Use',
      activeConfigHeading: 'Active Configuration',
      enabledTrue: 'Enabled (true)',
      enabledFalse: 'Disabled (false)',
      phasesHeading: 'Execution Phases',
      objectiveLabel: 'Objective',
      deliverableLabel: 'Deliverable',
      gateLabel: 'Exit Gate',
      rulesHeading: 'Rules & Guardrails',
      mustHeading: 'Must Follow',
      neverHeading: 'Never Do',
      exampleHeading: 'Example Prompt',
      bundleIntro: (count) =>
        `${count} skill${count === 1 ? ' is' : 's are'} currently active in this workspace. Read and enforce the matching skill specifications before modifying code.`,
      bundleEmpty:
        '_No skills are currently enabled. Enable at least one skill in Skill Hub to populate this bundle._',
      bundleListHeading: 'Active Skills Index',
      bundleTriggers: 'Triggers',
      bundleOverrides: 'Config overrides',
      customSubtitleFallback: 'Custom workflow skill',
      customDeliverableFallback: 'Phase verification record',
      customGateFallback: 'Manual or automated check passed',
      customStrictParamLabel: 'Strict Gate Mode',
      customStrictParamDesc:
        'Require every phase exit gate to pass before advancing to the next step.',
      customExamplePrompt: (name) =>
        `Enable the ${name} skill and follow every execution phase strictly for this task.`,
      duplicateSuffix: '(Custom Fork)',
    },
  },
};
