import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SKILLS } from '../data/defaultSkills';
import { localizeSkill } from '../data/defaultSkillsEn';
import {
  buildCustomSkillFromInput,
  countModifiedParams,
  duplicateSkillAsCustom,
  filterAndSortSkills,
  generateBundleManifest,
  generateSkillMarkdown,
  resolveSkillParams,
  slugifyName,
  validateCustomSkillInput,
} from './skillEngine';
import type { CustomSkillFormInput } from '../types/skill';

test('generateSkillMarkdown reflects parameter overrides and full spec sections in zh and en', () => {
  const maxMode = DEFAULT_SKILLS.find((s) => s.id === 'max-mode');
  assert.ok(maxMode, 'max-mode default skill must exist');

  const zhMd = generateSkillMarkdown(
    maxMode,
    {
      max_rounds: 3,
      unit_test_gate: false,
      viewport_audit: 'desktop-only',
    },
    'zh'
  );

  assert.match(zhMd, /name: max-mode/);
  assert.match(zhMd, /max_rounds: 3/);
  assert.match(zhMd, /unit_test_gate: false/);
  assert.match(zhMd, /viewport_audit: "desktop-only"/);
  assert.match(zhMd, /### 01\. 制定验收计划/);
  assert.match(zhMd, /## 完整工程执行规范/);
  assert.match(zhMd, /高级设计师评审量表与严重度分级/);
  assert.equal(
    countModifiedParams(maxMode, { max_rounds: 3, unit_test_gate: true }),
    1
  );

  const enMd = generateSkillMarkdown(maxMode, { max_rounds: 3 }, 'en');
  assert.match(enMd, /locale: "en"/);
  assert.match(enMd, /## When to Use/);
  assert.match(enMd, /### 01\. Verification Plan First/);
  assert.match(enMd, /## Detailed Engineering Specification/);
  assert.match(enMd, /Senior Product Designer Critique & Severity Rubric/);
});

test('localizeSkill attaches deep spec sections in both zh and en', () => {
  const maxMode = DEFAULT_SKILLS[0];
  const zhLocalized = localizeSkill(maxMode, 'zh');
  const enLocalized = localizeSkill(maxMode, 'en');

  assert.equal(zhLocalized.specSections?.length, 7);
  assert.equal(enLocalized.specSections?.length, 7);
  assert.equal(enLocalized.subtitle, 'Deep Delivery & Closed-Loop Verification Mode');
});

test('resolveSkillParams falls back cleanly to default values', () => {
  const maxMode = DEFAULT_SKILLS[0];
  const resolved = resolveSkillParams(maxMode, { max_rounds: 1 });
  assert.equal(resolved.max_rounds, 1);
  assert.equal(resolved.unit_test_gate, true);
  assert.equal(resolved.severity_gate, 'high-only');
});

test('filterAndSortSkills supports bilingual search across Chinese and English metadata', () => {
  const enabledIds = new Set(['max-mode', 'browser-inspector']);

  const searchEnglishInZhMode = filterAndSortSkills(DEFAULT_SKILLS, {
    view: 'all',
    category: 'all',
    searchQuery: 'headless chromium',
    enabledIds,
    sortMode: 'recommended',
    locale: 'zh',
  });
  assert.equal(searchEnglishInZhMode.length, 1);
  assert.equal(searchEnglishInZhMode[0].id, 'browser-inspector');

  const searchChineseInEnMode = filterAndSortSkills(DEFAULT_SKILLS, {
    view: 'all',
    category: 'all',
    searchQuery: '安全编码',
    enabledIds,
    sortMode: 'recommended',
    locale: 'en',
  });
  assert.equal(searchChineseInEnMode.length, 1);
  assert.equal(searchChineseInEnMode[0].id, 'security-baseline');
});

test('validateCustomSkillInput returns localized errors in both zh and en', () => {
  const emptyInput: CustomSkillFormInput = {
    name: '',
    slug: '',
    subtitle: '',
    category: '工程架构',
    summary: 'short',
    whenToUse: '',
    triggersText: '',
    phases: [{ title: '', objective: '', deliverable: '', gate: '' }],
    mustRulesText: '',
    neverRulesText: '',
    examplePrompt: '',
  };

  const zhErrors = validateCustomSkillInput(emptyInput, ['max-mode'], 'zh');
  assert.match(zhErrors.name ?? '', /技能名称/);
  assert.match(zhErrors.slug ?? '', /Slug/);

  const enErrors = validateCustomSkillInput(emptyInput, ['max-mode'], 'en');
  assert.match(enErrors.name ?? '', /at least 2 characters/);
  assert.match(enErrors.slug ?? '', /unique lowercase slug/);
  assert.match(enErrors.summary ?? '', /at least 10 characters/);
  assert.match(enErrors.phases ?? '', /at least 1 execution phase/);
});

test('buildCustomSkillFromInput and duplicateSkillAsCustom preserve locale and uniqueness', () => {
  assert.equal(slugifyName('Code Review Gate!'), 'code-review-gate');

  const created = buildCustomSkillFromInput(
    {
      name: 'Code Review Gate',
      slug: 'code-review-gate',
      subtitle: 'Pre-merge gate',
      category: '工程架构',
      summary: 'Checks change complexity, edge cases, and unit test coverage before merge.',
      whenToUse: 'Before opening a PR.',
      triggersText: 'code review, PR gate',
      phases: [
        {
          title: 'Impact Analysis',
          objective: 'Verify public API compatibility',
          deliverable: 'Impact summary',
          gate: 'No breaking changes',
        },
      ],
      mustRulesText: 'Document breaking changes',
      neverRulesText: 'Never commit debug logs',
      examplePrompt: '',
    },
    'en'
  );

  assert.equal(created.isBuiltIn, false);
  assert.equal(created.slug, 'code-review-gate');
  assert.equal(created.params[0].label, 'Strict Gate Mode');

  const maxMode = DEFAULT_SKILLS[0];
  const enCopy = duplicateSkillAsCustom(maxMode, ['max-mode'], 'en');
  assert.equal(enCopy.slug, 'max-mode-custom');
  assert.match(enCopy.name, /\(Custom Fork\)/);
  assert.equal(enCopy.specSections?.length, 7);
});

test('generateBundleManifest outputs valid localized JSON and AGENTS.md', () => {
  const active = DEFAULT_SKILLS.slice(0, 2);
  const configMap = { 'max-mode': { max_rounds: 3 } };

  const enJson = generateBundleManifest(active, configMap, 'json', 'en');
  const parsed = JSON.parse(enJson);
  assert.equal(parsed.locale, 'en');
  assert.equal(parsed.skills[0].category, 'Core Modes');
  assert.equal(parsed.skills[0].config.max_rounds, 3);

  const enMd = generateBundleManifest(active, configMap, 'agents-md', 'en');
  assert.match(enMd, /## Active Skills Index/);
  assert.match(enMd, /## Detailed Engineering Specification/);
});
