import { ArrowUpRight, Check } from 'lucide-react';
import { CATEGORY_LABELS, MESSAGES, type Locale } from '../i18n/messages';
import type { Skill, SkillParamValues } from '../types/skill';
import { countModifiedParams } from '../utils/skillEngine';

interface SkillCardProps {
  locale: Locale;
  skill: Skill;
  enabled: boolean;
  paramOverrides?: SkillParamValues;
  onToggleEnable: (skillId: string) => void;
  onInspect: (skillId: string) => void;
}

export function SkillCard({
  locale,
  skill,
  enabled,
  paramOverrides,
  onToggleEnable,
  onInspect,
}: SkillCardProps) {
  const t = MESSAGES[locale].card;
  const categoryLabel = CATEGORY_LABELS[locale][skill.category];
  const modifiedCount = countModifiedParams(skill, paramOverrides);

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5 min-w-0 truncate">
              <span className="truncate">{categoryLabel}</span>
              <span aria-hidden="true" className="shrink-0">·</span>
              <span className="font-mono tabular-nums shrink-0">v{skill.version}</span>
              <span aria-hidden="true" className="shrink-0">·</span>
              <span className="shrink-0">{skill.isBuiltIn ? t.builtIn : t.custom}</span>
              {modifiedCount > 0 && (
                <>
                  <span aria-hidden="true" className="shrink-0">·</span>
                  <span className="text-blue-700 font-medium tabular-nums shrink-0">
                    {t.modifiedParams(modifiedCount)}
                  </span>
                </>
              )}
            </div>

            <h3 className="text-base font-semibold text-slate-950 truncate">
              <button
                type="button"
                onClick={() => onInspect(skill.id)}
                className="text-left hover:text-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
              >
                {skill.name}
              </button>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 truncate">{skill.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleEnable(skill.id)}
            aria-pressed={enabled}
            aria-label={enabled ? t.disableAria(skill.name) : t.enableAria(skill.name)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              enabled
                ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            {enabled && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            <span>{enabled ? t.enabled : t.enable}</span>
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mt-3 mb-4">
          {skill.summary}
        </p>

        <p className="text-xs text-slate-500 font-mono truncate mb-4">
          {t.triggersPrefix}
          {skill.triggers.slice(0, 4).join(' / ')}
        </p>
      </div>

      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
          {t.footerMeta(skill.phases.length, skill.params.length)}
        </span>

        <button
          type="button"
          onClick={() => onInspect(skill.id)}
          aria-label={t.inspectAria(skill.name)}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
        >
          <span>{t.inspectButton}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
