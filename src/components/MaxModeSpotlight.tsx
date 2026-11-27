import { useState } from 'react';
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { MESSAGES, type Locale } from '../i18n/messages';
import type { Skill, SkillParamValues } from '../types/skill';
import { resolveSkillParams } from '../utils/skillEngine';

interface MaxModeSpotlightProps {
  locale: Locale;
  skill: Skill;
  enabled: boolean;
  paramOverrides?: SkillParamValues;
  onToggleEnable: (skillId: string) => void;
  onInspect: (skillId: string, initialTab?: 'overview' | 'config' | 'markdown') => void;
}

export function MaxModeSpotlight({
  locale,
  skill,
  enabled,
  paramOverrides,
  onToggleEnable,
  onInspect,
}: MaxModeSpotlightProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const t = MESSAGES[locale].spotlight;
  const activePhase = skill.phases[activePhaseIndex] ?? skill.phases[0];
  const resolved = resolveSkillParams(skill, paramOverrides);

  const viewportLabel =
    resolved.viewport_audit === 'desktop-only'
      ? t.viewportDesktopOnly
      : resolved.viewport_audit === 'responsive-matrix'
        ? t.viewportResponsiveMatrix
        : t.viewportDesktopAndMobile;

  return (
    <section
      aria-labelledby="max-mode-spotlight-heading"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 items-stretch">
        <div className="xl:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b xl:border-b-0 xl:border-r border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-3">
              <span className="font-medium text-blue-700 whitespace-nowrap">
                {t.kickerFeatured}
              </span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{t.kickerBuiltIn}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums whitespace-nowrap">
                v{skill.version}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="basis-full sm:basis-auto text-slate-600">
                {enabled ? t.statusEnabled : t.statusDisabled}
              </span>
            </div>

            <h2
              id="max-mode-spotlight-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-3"
            >
              {skill.name} — {skill.subtitle}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mb-6">
              {skill.summary}
            </p>

            <dl className="grid grid-cols-3 gap-4 py-4 border-y border-slate-100 mb-6">
              <div>
                <dt className="text-xs text-slate-500 mb-1">{t.metricPhases}</dt>
                <dd className="text-base font-semibold font-mono tabular-nums text-slate-950">
                  {t.metricPhasesValue(skill.phases.length)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">{t.metricMaxRounds}</dt>
                <dd className="text-base font-semibold font-mono tabular-nums text-slate-950">
                  {t.metricMaxRoundsValue(String(resolved.max_rounds))}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 mb-1">{t.metricViewport}</dt>
                <dd className="text-sm sm:text-base font-semibold text-slate-950 truncate">
                  {viewportLabel}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onInspect(skill.id, 'config')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.ctaConfigure}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleEnable(skill.id)}
              aria-pressed={enabled}
              aria-label={enabled ? t.ctaDisableAria : t.ctaEnableAria}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                enabled
                  ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {enabled && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>{enabled ? t.ctaEnabled : t.ctaEnable}</span>
            </button>

            <button
              type="button"
              onClick={() => onInspect(skill.id, 'markdown')}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>{t.ctaViewMarkdown}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="xl:col-span-5 bg-slate-50/70 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {t.pipelineTitle}
              </h3>
              <span className="text-xs text-slate-500 whitespace-nowrap">
                {t.pipelineHint}
              </span>
            </div>

            <ol className="space-y-1.5 mb-5">
              {skill.phases.map((phase, index) => {
                const isSelected = index === activePhaseIndex;
                return (
                  <li key={phase.id}>
                    <button
                      type="button"
                      onClick={() => setActivePhaseIndex(index)}
                      aria-current={isSelected ? 'step' : undefined}
                      className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        isSelected
                          ? 'bg-white text-slate-950 font-medium border border-slate-200'
                          : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 border border-transparent'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-blue-600 font-semibold' : 'text-slate-400'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{phase.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {activePhase && (
            <div className="pt-4 border-t border-slate-200 space-y-2">
              <p className="text-xs font-medium text-slate-900">
                {String(activePhaseIndex + 1).padStart(2, '0')}. {activePhase.title}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activePhase.objective}
              </p>
              <p className="text-xs text-slate-500">
                <span className="font-medium text-slate-700">{t.gatePrefix}</span>
                {activePhase.gate}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
