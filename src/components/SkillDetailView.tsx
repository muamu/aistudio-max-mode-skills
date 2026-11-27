import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileCode2,
  ListChecks,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { CATEGORY_LABELS, MESSAGES, type Locale } from '../i18n/messages';
import type { Skill, SkillParamValues } from '../types/skill';
import {
  countModifiedParams,
  generateSkillMarkdown,
  resolveSkillParams,
} from '../utils/skillEngine';

export type SkillDetailTab = 'overview' | 'config' | 'markdown';

interface SkillDetailViewProps {
  locale: Locale;
  skill: Skill;
  enabled: boolean;
  paramOverrides?: SkillParamValues;
  initialTab?: SkillDetailTab;
  showBackButton?: boolean;
  onBack?: () => void;
  onToggleEnable: (skillId: string) => void;
  onUpdateParam: (
    skillId: string,
    key: string,
    value: string | number | boolean
  ) => void;
  onResetParams: (skillId: string) => void;
  onDuplicateSkill: (skill: Skill) => void;
  onDeleteSkill: (skillId: string) => void;
}

export function SkillDetailView({
  locale,
  skill,
  enabled,
  paramOverrides,
  initialTab = 'overview',
  showBackButton = true,
  onBack,
  onToggleEnable,
  onUpdateParam,
  onResetParams,
  onDuplicateSkill,
  onDeleteSkill,
}: SkillDetailViewProps) {
  const [activeTab, setActiveTab] = useState<SkillDetailTab>(initialTab);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const t = MESSAGES[locale].detail;
  const cardT = MESSAGES[locale].card;
  const categoryLabel = CATEGORY_LABELS[locale][skill.category];

  useEffect(() => {
    setActiveTab(initialTab);
  }, [skill.id, initialTab]);

  const resolvedParams = resolveSkillParams(skill, paramOverrides);
  const modifiedCount = countModifiedParams(skill, paramOverrides);
  const markdownSource = generateSkillMarkdown(skill, paramOverrides, locale);
  const markdownLineCount = markdownSource.split('\n').length;

  const mustRules = skill.rules.filter((r) => r.kind === 'must');
  const neverRules = skill.rules.filter((r) => r.kind === 'never');

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownSource);
      setCopiedMarkdown(true);
      window.setTimeout(() => setCopiedMarkdown(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(skill.examplePrompt);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownSource], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${skill.slug}-SKILL.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabs: { id: SkillDetailTab; label: string; icon: typeof ListChecks }[] = [
    { id: 'overview', label: t.tabOverview, icon: ListChecks },
    { id: 'config', label: t.tabConfig, icon: SlidersHorizontal },
    { id: 'markdown', label: t.tabMarkdown, icon: FileCode2 },
  ];

  return (
    <div className="space-y-6">
      {showBackButton && onBack && (
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.backToDirectory}</span>
          </button>
        </div>
      )}

      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
              <span className="font-medium text-slate-700">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{skill.slug}/SKILL.md</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">v{skill.version}</span>
              <span aria-hidden="true">·</span>
              <span>{skill.author}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {t.updatedAt(skill.updatedAt)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              {skill.name} — {skill.subtitle}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {skill.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleEnable(skill.id)}
              aria-pressed={enabled}
              aria-label={
                enabled
                  ? cardT.disableAria(skill.name)
                  : cardT.enableAria(skill.name)
              }
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                enabled
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {enabled && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>{enabled ? t.enabledInWorkspace : t.enableThisSkill}</span>
            </button>

            <button
              type="button"
              onClick={() => onDuplicateSkill(skill)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Copy className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span>{t.duplicateToCustom}</span>
            </button>

            {!skill.isBuiltIn && (
              <button
                type="button"
                onClick={() => onDeleteSkill(skill.id)}
                aria-label={t.deleteAria(skill.name)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-red-200 bg-white text-sm font-medium text-red-700 hover:bg-red-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.deleteButton}</span>
              </button>
            )}
          </div>
        </div>

        <div className="pt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0 overflow-x-auto max-w-full"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {tab.id === 'config' && modifiedCount > 0 && (
                    <span className="font-mono text-xs tabular-nums text-blue-700">
                      ({modifiedCount})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 font-mono truncate min-w-0">
            {t.triggersPrefix}
            {skill.triggers.join(' / ')}
          </p>
        </div>
      </section>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-slate-950 mb-2">
              {t.whenToUseTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {skill.whenToUse}
            </p>

            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 mb-1.5">
                  {t.examplePromptLabel}
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">
                  “{skill.examplePrompt}”
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>{t.copiedPrompt}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>{t.copyPrompt}</span>
                  </>
                )}
              </button>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-950">
                {t.phasesTitle}
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {t.phasesCount(skill.phases.length)}
              </span>
            </div>

            <ol className="divide-y divide-slate-100">
              {skill.phases.map((phase, index) => (
                <li
                  key={phase.id}
                  className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-sm font-semibold tabular-nums text-blue-600">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <h3 className="text-base font-semibold text-slate-950">
                      {phase.title}
                    </h3>
                  </div>
                  <div className="md:col-span-8 space-y-2 text-sm">
                    <p className="text-slate-700 leading-relaxed">{phase.objective}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                      <div>
                        <span className="text-slate-500">{t.deliverablePrefix}</span>
                        <span className="text-slate-800">{phase.deliverable}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">{t.gatePrefix}</span>
                        <span className="text-slate-800">{phase.gate}</span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {skill.specSections && skill.specSections.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <div className="flex items-baseline justify-between mb-6">
                <h2 className="text-lg font-semibold text-slate-950">
                  {locale === 'en'
                    ? 'Detailed Engineering Specification'
                    : '完整工程执行规范'}
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {locale === 'en'
                    ? `${skill.specSections.length} sections`
                    : `共 ${skill.specSections.length} 章`}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {skill.specSections.map((section) => (
                  <div key={section.id} className="py-6 first:pt-0 last:pb-0 space-y-3">
                    <h3 className="text-base font-semibold text-slate-950">
                      {section.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {section.summary}
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700 leading-relaxed pl-5 list-disc marker:text-slate-300">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                    {section.codeExample && (
                      <div className="pt-2">
                        <p className="text-xs font-medium text-slate-500 mb-2">
                          {section.codeExample.caption}
                        </p>
                        <pre className="p-4 rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono leading-relaxed text-slate-800 overflow-x-auto">
                          <code>{section.codeExample.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {(mustRules.length > 0 || neverRules.length > 0) && (
            <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                <div className="p-6 sm:p-8">
                  <h2 className="text-base font-semibold text-slate-950 mb-4">
                    {t.mustRulesTitle}
                  </h2>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    {mustRules.map((rule) => (
                      <li key={rule.id} className="flex items-start gap-2.5">
                        <span
                          className="font-mono text-xs font-semibold text-emerald-700 mt-0.5 shrink-0"
                          aria-hidden="true"
                        >
                          DO
                        </span>
                        <span>{rule.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-8">
                  <h2 className="text-base font-semibold text-slate-950 mb-4">
                    {t.neverRulesTitle}
                  </h2>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    {neverRules.map((rule) => (
                      <li key={rule.id} className="flex items-start gap-2.5">
                        <span
                          className="font-mono text-xs font-semibold text-red-700 mt-0.5 shrink-0"
                          aria-hidden="true"
                        >
                          NO
                        </span>
                        <span>{rule.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {activeTab === 'config' && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">
                {t.configTitle}
              </h2>
              <p className="text-sm text-slate-500 mt-1">{t.configDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onResetParams(skill.id)}
              disabled={modifiedCount === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.resetDefaults}</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {skill.params.map((param) => {
              const currentValue = resolvedParams[param.key];
              const inputId = `param-${skill.id}-${param.key}`;

              return (
                <div
                  key={param.key}
                  className="py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <label
                        htmlFor={inputId}
                        className="text-sm font-semibold text-slate-900"
                      >
                        {param.label}
                      </label>
                      <code className="font-mono text-xs font-normal text-slate-400">
                        {param.key}
                      </code>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {param.description}
                    </p>
                  </div>

                  <div className="shrink-0 w-full md:w-auto flex md:justify-end">
                    {param.type === 'boolean' && (
                      <button
                        id={inputId}
                        type="button"
                        role="switch"
                        aria-checked={Boolean(currentValue)}
                        aria-label={param.label}
                        onClick={() =>
                          onUpdateParam(skill.id, param.key, !Boolean(currentValue))
                        }
                        className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                          currentValue
                            ? 'border-blue-200 bg-blue-50 text-blue-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`inline-block h-3.5 w-6 rounded-full transition-colors relative ${
                            currentValue ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white transition-transform ${
                              currentValue ? 'translate-x-3' : 'translate-x-0.5'
                            }`}
                          />
                        </span>
                        <span>{currentValue ? t.switchOn : t.switchOff}</span>
                      </button>
                    )}

                    {param.type === 'number' && (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={t.decreaseAria(param.label)}
                          disabled={
                            typeof param.min === 'number' &&
                            Number(currentValue) <= param.min
                          }
                          onClick={() => {
                            const next = Number(currentValue) - 1;
                            if (typeof param.min === 'number' && next < param.min) return;
                            onUpdateParam(skill.id, param.key, next);
                          }}
                          className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 font-mono"
                        >
                          -
                        </button>
                        <input
                          id={inputId}
                          type="number"
                          min={param.min}
                          max={param.max}
                          value={Number(currentValue)}
                          onChange={(e) => {
                            const parsed = Number(e.target.value);
                            if (Number.isNaN(parsed)) return;
                            const clamped = Math.min(
                              param.max ?? parsed,
                              Math.max(param.min ?? parsed, parsed)
                            );
                            onUpdateParam(skill.id, param.key, clamped);
                          }}
                          className="w-20 h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-center text-sm font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label={t.increaseAria(param.label)}
                          disabled={
                            typeof param.max === 'number' &&
                            Number(currentValue) >= param.max
                          }
                          onClick={() => {
                            const next = Number(currentValue) + 1;
                            if (typeof param.max === 'number' && next > param.max) return;
                            onUpdateParam(skill.id, param.key, next);
                          }}
                          className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 font-mono"
                        >
                          +
                        </button>
                        {param.unit && (
                          <span className="text-xs text-slate-500 ml-1">
                            {param.unit}
                          </span>
                        )}
                      </div>
                    )}

                    {param.type === 'select' && param.options && (
                      <select
                        id={inputId}
                        value={String(currentValue)}
                        onChange={(e) =>
                          onUpdateParam(skill.id, param.key, e.target.value)
                        }
                        className="h-10 w-full md:w-80 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                      >
                        {param.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-xs text-slate-500">{t.configFooterHint}</span>
            <button
              type="button"
              onClick={() => setActiveTab('markdown')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.previewMarkdownCta}</span>
            </button>
          </div>
        </section>
      )}

      {activeTab === 'markdown' && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
            <div>
              <div className="flex items-baseline gap-2.5">
                <h2 className="text-sm font-semibold font-mono text-slate-900">
                  skills/{skill.slug}/SKILL.md
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {markdownLineCount} {locale === 'en' ? 'lines' : '行'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{t.markdownSubtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                {copiedMarkdown ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>{t.copiedMarkdown}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>{t.copyMarkdown}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 text-xs font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.downloadMarkdown}</span>
              </button>
            </div>
          </div>

          <pre className="p-6 text-xs sm:text-sm font-mono leading-relaxed text-slate-800 bg-slate-50/30 overflow-x-auto whitespace-pre-wrap">
            <code>{markdownSource}</code>
          </pre>
        </section>
      )}
    </div>
  );
}
