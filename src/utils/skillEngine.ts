import type {
  BundleFormat,
  CustomSkillFormInput,
  CustomSkillValidationErrors,
  HubView,
  Skill,
  SkillCategory,
  SkillConfigMap,
  SkillParamValues,
  SortMode,
} from '../types/skill';
import { CATEGORY_LABELS, MESSAGES, type Locale } from '../i18n/messages';
import { localizeSkill } from '../data/defaultSkillsEn';

export function resolveSkillParams(
  skill: Skill,
  overrides?: SkillParamValues
): SkillParamValues {
  const resolved: SkillParamValues = {};
  for (const param of skill.params) {
    if (overrides && Object.prototype.hasOwnProperty.call(overrides, param.key)) {
      resolved[param.key] = overrides[param.key];
    } else {
      resolved[param.key] = param.defaultValue;
    }
  }
  return resolved;
}

export function countModifiedParams(
  skill: Skill,
  overrides?: SkillParamValues
): number {
  if (!overrides) return 0;
  let count = 0;
  for (const param of skill.params) {
    if (
      Object.prototype.hasOwnProperty.call(overrides, param.key) &&
      overrides[param.key] !== param.defaultValue
    ) {
      count += 1;
    }
  }
  return count;
}

export function slugifyName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function generateSkillMarkdown(
  rawSkill: Skill,
  overrides?: SkillParamValues,
  locale: Locale = 'zh'
): string {
  const skill = localizeSkill(rawSkill, locale);
  const m = MESSAGES[locale].markdown;
  const categoryLabel = CATEGORY_LABELS[locale][skill.category];
  const params = resolveSkillParams(skill, overrides);
  const lines: string[] = [];

  lines.push('---');
  lines.push(`name: ${skill.slug}`);
  lines.push(`title: "${skill.name} — ${skill.subtitle}"`);
  lines.push(`category: "${categoryLabel}"`);
  lines.push(`version: "${skill.version}"`);
  lines.push(`locale: "${locale}"`);
  lines.push(`description: >-`);
  lines.push(`  ${skill.summary}`);
  if (skill.triggers.length > 0) {
    lines.push('triggers:');
    for (const trigger of skill.triggers) {
      lines.push(`  - "${trigger}"`);
    }
  }
  if (skill.params.length > 0) {
    lines.push('config:');
    for (const param of skill.params) {
      const value = params[param.key];
      const formatted = typeof value === 'string' ? `"${value}"` : String(value);
      lines.push(`  ${param.key}: ${formatted}`);
    }
  }
  lines.push('---');
  lines.push('');
  lines.push(`# ${skill.name}: ${skill.subtitle}`);
  lines.push('');
  lines.push(skill.summary);
  lines.push('');
  lines.push(`## ${m.whenToUseHeading}`);
  lines.push('');
  lines.push(skill.whenToUse);
  lines.push('');

  if (skill.params.length > 0) {
    lines.push(`## ${m.activeConfigHeading}`);
    lines.push('');
    for (const param of skill.params) {
      const value = params[param.key];
      let displayValue = String(value);
      if (param.type === 'boolean') {
        displayValue = value ? m.enabledTrue : m.enabledFalse;
      } else if (param.type === 'select' && param.options) {
        const matched = param.options.find((opt) => opt.value === value);
        displayValue = matched ? `${matched.label} (${String(value)})` : String(value);
      } else if (param.unit) {
        displayValue = `${String(value)} ${param.unit}`;
      }
      lines.push(`- **${param.label}** (\`${param.key}\`): ${displayValue}`);
    }
    lines.push('');
  }

  lines.push(`## ${m.phasesHeading}`);
  lines.push('');
  skill.phases.forEach((phase, index) => {
    const num = String(index + 1).padStart(2, '0');
    lines.push(`### ${num}. ${phase.title}`);
    lines.push(`- **${m.objectiveLabel}**: ${phase.objective}`);
    lines.push(`- **${m.deliverableLabel}**: ${phase.deliverable}`);
    lines.push(`- **${m.gateLabel}**: ${phase.gate}`);
    lines.push('');
  });

  if (skill.specSections && skill.specSections.length > 0) {
    lines.push(
      locale === 'en'
        ? '## Detailed Engineering Specification'
        : '## 完整工程执行规范'
    );
    lines.push('');
    for (const section of skill.specSections) {
      lines.push(`### ${section.title}`);
      lines.push('');
      lines.push(section.summary);
      lines.push('');
      for (const bullet of section.bullets) {
        lines.push(`- ${bullet}`);
      }
      lines.push('');
      if (section.codeExample) {
        lines.push(`\`\`\`${section.codeExample.language}`);
        lines.push(section.codeExample.code);
        lines.push('```');
        lines.push('');
      }
    }
  }

  const mustRules = skill.rules.filter((r) => r.kind === 'must');
  const neverRules = skill.rules.filter((r) => r.kind === 'never');

  if (mustRules.length > 0 || neverRules.length > 0) {
    lines.push(`## ${m.rulesHeading}`);
    lines.push('');
    if (mustRules.length > 0) {
      lines.push(`### ${m.mustHeading}`);
      for (const rule of mustRules) {
        lines.push(`- ${rule.text}`);
      }
      lines.push('');
    }
    if (neverRules.length > 0) {
      lines.push(`### ${m.neverHeading}`);
      for (const rule of neverRules) {
        lines.push(`- ${rule.text}`);
      }
      lines.push('');
    }
  }

  if (skill.examplePrompt.trim()) {
    lines.push(`## ${m.exampleHeading}`);
    lines.push('');
    lines.push(`> ${skill.examplePrompt.trim()}`);
    lines.push('');
  }

  return lines.join('\n');
}

export interface FilterSkillsOptions {
  view: HubView;
  category: SkillCategory | 'all';
  searchQuery: string;
  enabledIds: Set<string>;
  sortMode: SortMode;
  locale?: Locale;
}

export function filterAndSortSkills(
  skills: Skill[],
  options: FilterSkillsOptions
): Skill[] {
  const query = options.searchQuery.trim().toLowerCase();
  const locale = options.locale ?? 'zh';

  const filtered = skills.filter((skill) => {
    if (options.view === 'enabled' && !options.enabledIds.has(skill.id)) {
      return false;
    }
    if (options.view === 'custom' && skill.isBuiltIn) {
      return false;
    }
    if (options.category !== 'all' && skill.category !== options.category) {
      return false;
    }
    if (!query) return true;

    const zhSkill = localizeSkill(skill, 'zh');
    const enSkill = localizeSkill(skill, 'en');

    const haystack = [
      zhSkill.name,
      zhSkill.slug,
      zhSkill.subtitle,
      zhSkill.category,
      CATEGORY_LABELS.en[zhSkill.category],
      zhSkill.summary,
      zhSkill.whenToUse,
      ...zhSkill.triggers,
      enSkill.subtitle,
      enSkill.summary,
      enSkill.whenToUse,
      ...enSkill.triggers,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  return [...filtered].sort((a, b) => {
    if (options.sortMode === 'name') {
      return a.name.localeCompare(b.name, locale === 'en' ? 'en' : 'zh-CN');
    }
    if (options.sortMode === 'enabled-first') {
      const aEnabled = options.enabledIds.has(a.id) ? 1 : 0;
      const bEnabled = options.enabledIds.has(b.id) ? 1 : 0;
      if (aEnabled !== bEnabled) return bEnabled - aEnabled;
    }
    const aFeatured = a.featured ? 1 : 0;
    const bFeatured = b.featured ? 1 : 0;
    if (aFeatured !== bFeatured) return bFeatured - aFeatured;
    return 0;
  });
}

export function validateCustomSkillInput(
  input: CustomSkillFormInput,
  existingSlugs: string[],
  locale: Locale = 'zh'
): CustomSkillValidationErrors {
  const v = MESSAGES[locale].validation;
  const errors: CustomSkillValidationErrors = {};
  const trimmedName = input.name.trim();
  const trimmedSlug = input.slug.trim();
  const trimmedSummary = input.summary.trim();

  if (trimmedName.length < 2) {
    errors.name = v.nameTooShort;
  }

  if (!trimmedSlug) {
    errors.slug = v.slugRequired;
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trimmedSlug)) {
    errors.slug = v.slugInvalid;
  } else if (existingSlugs.includes(trimmedSlug)) {
    errors.slug = v.slugTaken(trimmedSlug);
  }

  if (trimmedSummary.length < 10) {
    errors.summary = v.summaryTooShort;
  }

  const validPhases = input.phases.filter(
    (phase) => phase.title.trim().length > 0 && phase.objective.trim().length > 0
  );
  if (validPhases.length === 0) {
    errors.phases = v.phasesRequired;
  }

  return errors;
}

export function buildCustomSkillFromInput(
  input: CustomSkillFormInput,
  locale: Locale = 'zh'
): Skill {
  const m = MESSAGES[locale].markdown;
  const slug = input.slug.trim();
  const today = new Date().toISOString().slice(0, 10);

  const triggers = input.triggersText
    .split(/[,，、\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

  const phases = input.phases
    .filter((p) => p.title.trim().length > 0 && p.objective.trim().length > 0)
    .map((p, index) => ({
      id: `${slug}-p${index + 1}`,
      title: p.title.trim(),
      objective: p.objective.trim(),
      deliverable: p.deliverable.trim() || m.customDeliverableFallback,
      gate: p.gate.trim() || m.customGateFallback,
    }));

  const mustRules = input.mustRulesText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((text, idx) => ({ id: `${slug}-must-${idx + 1}`, kind: 'must' as const, text }));

  const neverRules = input.neverRulesText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((text, idx) => ({ id: `${slug}-never-${idx + 1}`, kind: 'never' as const, text }));

  return {
    id: `custom-${slug}-${Date.now()}`,
    slug,
    name: input.name.trim(),
    subtitle: input.subtitle.trim() || m.customSubtitleFallback,
    category: input.category,
    author: 'Workspace Custom',
    version: '1.0.0',
    updatedAt: today,
    isBuiltIn: false,
    summary: input.summary.trim(),
    whenToUse: input.whenToUse.trim() || input.summary.trim(),
    triggers: triggers.length > 0 ? triggers : [slug],
    phases,
    rules: [...mustRules, ...neverRules],
    params: [
      {
        key: 'strict_mode',
        label: m.customStrictParamLabel,
        description: m.customStrictParamDesc,
        type: 'boolean',
        defaultValue: true,
      },
    ],
    examplePrompt:
      input.examplePrompt.trim() || m.customExamplePrompt(input.name.trim()),
  };
}

export function duplicateSkillAsCustom(
  source: Skill,
  existingSlugs: string[],
  locale: Locale = 'zh'
): Skill {
  const localizedSource = localizeSkill(source, locale);
  const m = MESSAGES[locale].markdown;
  let candidateSlug = `${source.slug}-custom`;
  let counter = 2;
  while (existingSlugs.includes(candidateSlug)) {
    candidateSlug = `${source.slug}-custom-${counter}`;
    counter += 1;
  }

  const today = new Date().toISOString().slice(0, 10);
  return {
    ...localizedSource,
    id: `custom-${candidateSlug}-${Date.now()}`,
    slug: candidateSlug,
    name: `${localizedSource.name} ${m.duplicateSuffix}`,
    author: 'Workspace Custom',
    version: '1.0.0',
    updatedAt: today,
    featured: false,
    isBuiltIn: false,
    phases: localizedSource.phases.map((phase, idx) => ({
      ...phase,
      id: `${candidateSlug}-p${idx + 1}`,
    })),
    rules: localizedSource.rules.map((rule, idx) => ({
      ...rule,
      id: `${candidateSlug}-r${idx + 1}`,
    })),
    params: localizedSource.params.map((param) => ({ ...param })),
    specSections: localizedSource.specSections?.map((sec) => ({
      ...sec,
      bullets: [...sec.bullets],
      codeExample: sec.codeExample ? { ...sec.codeExample } : undefined,
    })),
  };
}

export function generateBundleManifest(
  enabledSkills: Skill[],
  configMap: SkillConfigMap,
  format: BundleFormat,
  locale: Locale = 'zh'
): string {
  const m = MESSAGES[locale].markdown;

  if (format === 'json') {
    const payload = {
      schemaVersion: '1.0',
      locale,
      generatedBy: 'Skill Hub',
      enabledCount: enabledSkills.length,
      skills: enabledSkills.map((rawSkill) => {
        const skill = localizeSkill(rawSkill, locale);
        return {
          slug: skill.slug,
          name: skill.name,
          category: CATEGORY_LABELS[locale][skill.category],
          version: skill.version,
          path: `skills/${skill.slug}/SKILL.md`,
          triggers: skill.triggers,
          config: resolveSkillParams(skill, configMap[skill.id]),
        };
      }),
    };
    return JSON.stringify(payload, null, 2);
  }

  const lines: string[] = [];
  lines.push('# AGENTS.md — Skill Hub Active Skills Bundle');
  lines.push('');
  lines.push(m.bundleIntro(enabledSkills.length));
  lines.push('');

  if (enabledSkills.length === 0) {
    lines.push(m.bundleEmpty);
    return lines.join('\n');
  }

  lines.push(`## ${m.bundleListHeading}`);
  lines.push('');
  enabledSkills.forEach((rawSkill, idx) => {
    const skill = localizeSkill(rawSkill, locale);
    const params = resolveSkillParams(skill, configMap[skill.id]);
    const paramSummary = Object.entries(params)
      .map(([k, v]) => `${k}=${String(v)}`)
      .join(', ');
    lines.push(
      `${idx + 1}. **${skill.name}** (\`skills/${skill.slug}/SKILL.md\`) — ${skill.subtitle}`
    );
    lines.push(`   - ${m.bundleTriggers}: ${skill.triggers.join(' / ')}`);
    if (paramSummary) {
      lines.push(`   - ${m.bundleOverrides}: \`${paramSummary}\``);
    }
  });
  lines.push('');
  lines.push('---');
  lines.push('');

  for (const skill of enabledSkills) {
    lines.push(generateSkillMarkdown(skill, configMap[skill.id], locale));
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}
