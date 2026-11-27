import { useEffect, useRef, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/defaultSkills';
import { CATEGORY_LABELS, MESSAGES, type Locale } from '../i18n/messages';
import type {
  CustomSkillFormInput,
  CustomSkillValidationErrors,
  SkillCategory,
} from '../types/skill';
import { slugifyName, validateCustomSkillInput } from '../utils/skillEngine';

interface CreateSkillModalProps {
  locale: Locale;
  open: boolean;
  existingSlugs: string[];
  onClose: () => void;
  onCreate: (input: CustomSkillFormInput) => void;
}

const INITIAL_FORM: CustomSkillFormInput = {
  name: '',
  slug: '',
  subtitle: '',
  category: '工程架构',
  summary: '',
  whenToUse: '',
  triggersText: '',
  phases: [
    {
      title: '',
      objective: '',
      deliverable: '',
      gate: '',
    },
  ],
  mustRulesText: '',
  neverRulesText: '',
  examplePrompt: '',
};

export function CreateSkillModal({
  locale,
  open,
  existingSlugs,
  onClose,
  onCreate,
}: CreateSkillModalProps) {
  const [form, setForm] = useState<CustomSkillFormInput>(INITIAL_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState<CustomSkillValidationErrors>({});
  const formScrollRef = useRef<HTMLFormElement | null>(null);

  const t = MESSAGES[locale].createModal;
  const catLabels = CATEGORY_LABELS[locale];

  useEffect(() => {
    if (!open) return;
    setForm(INITIAL_FORM);
    setSlugTouched(false);
    setErrors({});
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleNameChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: slugTouched ? prev.slug : slugifyName(value),
    }));
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handlePhaseChange = (
    index: number,
    field: 'title' | 'objective' | 'deliverable' | 'gate',
    value: string
  ) => {
    setForm((prev) => {
      const nextPhases = prev.phases.map((phase, i) =>
        i === index ? { ...phase, [field]: value } : phase
      );
      return { ...prev, phases: nextPhases };
    });
    if (errors.phases) {
      setErrors((prev) => ({ ...prev, phases: undefined }));
    }
  };

  const addPhase = () => {
    setForm((prev) => ({
      ...prev,
      phases: [
        ...prev.phases,
        { title: '', objective: '', deliverable: '', gate: '' },
      ],
    }));
  };

  const removePhase = (index: number) => {
    setForm((prev) => ({
      ...prev,
      phases: prev.phases.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCustomSkillInput(form, existingSlugs, locale);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name || validationErrors.slug || validationErrors.summary) {
        formScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    onCreate(form);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-skill-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-slate-950/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h2
              id="create-skill-modal-title"
              className="text-lg font-semibold text-slate-950"
            >
              {t.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form
          id="create-skill-form"
          ref={formScrollRef}
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-y-auto px-6 py-5 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="skill-name-input"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.nameLabel}
              </label>
              <input
                id="skill-name-input"
                type="text"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder={t.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                className={`w-full h-10 rounded-lg border px-3 text-sm text-slate-900 focus:outline-none ${
                  errors.name
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-slate-300 focus:border-blue-600'
                }`}
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="skill-slug-input"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.slugLabel}
              </label>
              <input
                id="skill-slug-input"
                type="text"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setForm((prev) => ({ ...prev, slug: e.target.value }));
                  if (errors.slug) {
                    setErrors((prev) => ({ ...prev, slug: undefined }));
                  }
                }}
                placeholder={t.slugPlaceholder}
                aria-invalid={Boolean(errors.slug)}
                className={`w-full h-10 rounded-lg border px-3 text-sm font-mono text-slate-900 focus:outline-none ${
                  errors.slug
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-slate-300 focus:border-blue-600'
                }`}
              />
              {errors.slug && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.slug}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="skill-subtitle-input"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.subtitleLabel}
              </label>
              <input
                id="skill-subtitle-input"
                type="text"
                value={form.subtitle}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subtitle: e.target.value }))
                }
                placeholder={t.subtitlePlaceholder}
                className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="skill-category-select"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.categoryLabel}
              </label>
              <select
                id="skill-category-select"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value as SkillCategory,
                  }))
                }
                className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {SKILL_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {catLabels[category]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="skill-summary-input"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              {t.summaryLabel}
            </label>
            <textarea
              id="skill-summary-input"
              rows={2}
              value={form.summary}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, summary: e.target.value }));
                if (errors.summary) {
                  setErrors((prev) => ({ ...prev, summary: undefined }));
                }
              }}
              placeholder={t.summaryPlaceholder}
              aria-invalid={Boolean(errors.summary)}
              className={`w-full rounded-lg border p-3 text-sm text-slate-900 focus:outline-none ${
                errors.summary
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-slate-300 focus:border-blue-600'
              }`}
            />
            {errors.summary && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.summary}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="skill-triggers-input"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              {t.triggersLabel}
            </label>
            <input
              id="skill-triggers-input"
              type="text"
              value={form.triggersText}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, triggersText: e.target.value }))
              }
              placeholder={t.triggersPlaceholder}
              className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {t.phasesTitle}
                </h3>
                <p className="text-xs text-slate-500">{t.phasesSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={addPhase}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.addPhase}</span>
              </button>
            </div>

            {errors.phases && (
              <p role="alert" className="mb-3 text-xs text-red-600">
                {errors.phases}
              </p>
            )}

            <div className="space-y-4">
              {form.phases.map((phase, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-slate-700">
                      {t.phaseIndex(String(idx + 1).padStart(2, '0'))}
                    </span>
                    {form.phases.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePhase(idx)}
                        aria-label={t.removePhaseAria(idx + 1)}
                        className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.removePhase}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor={`phase-title-${idx}`}
                        className="block text-xs text-slate-600 mb-1"
                      >
                        {t.phaseTitleLabel}
                      </label>
                      <input
                        id={`phase-title-${idx}`}
                        type="text"
                        value={phase.title}
                        onChange={(e) =>
                          handlePhaseChange(idx, 'title', e.target.value)
                        }
                        placeholder={t.phaseTitlePlaceholder}
                        className="w-full h-9 rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`phase-gate-${idx}`}
                        className="block text-xs text-slate-600 mb-1"
                      >
                        {t.phaseGateLabel}
                      </label>
                      <input
                        id={`phase-gate-${idx}`}
                        type="text"
                        value={phase.gate}
                        onChange={(e) =>
                          handlePhaseChange(idx, 'gate', e.target.value)
                        }
                        placeholder={t.phaseGatePlaceholder}
                        className="w-full h-9 rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`phase-objective-${idx}`}
                      className="block text-xs text-slate-600 mb-1"
                    >
                      {t.phaseObjectiveLabel}
                    </label>
                    <input
                      id={`phase-objective-${idx}`}
                      type="text"
                      value={phase.objective}
                      onChange={(e) =>
                        handlePhaseChange(idx, 'objective', e.target.value)
                      }
                      placeholder={t.phaseObjectivePlaceholder}
                      className="w-full h-9 rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label
                htmlFor="skill-must-rules"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.mustRulesLabel}
              </label>
              <textarea
                id="skill-must-rules"
                rows={3}
                value={form.mustRulesText}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, mustRulesText: e.target.value }))
                }
                placeholder={t.mustRulesPlaceholder}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="skill-never-rules"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.neverRulesLabel}
              </label>
              <textarea
                id="skill-never-rules"
                rows={3}
                value={form.neverRulesText}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, neverRulesText: e.target.value }))
                }
                placeholder={t.neverRulesPlaceholder}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            form="create-skill-form"
            className="px-4 py-2 rounded-lg bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            {t.submit}
          </button>
        </div>
      </div>
    </div>
  );
}
