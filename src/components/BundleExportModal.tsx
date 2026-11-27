import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { MESSAGES, type Locale } from '../i18n/messages';
import type { BundleFormat, Skill, SkillConfigMap } from '../types/skill';
import { generateBundleManifest } from '../utils/skillEngine';

interface BundleExportModalProps {
  locale: Locale;
  open: boolean;
  enabledSkills: Skill[];
  configMap: SkillConfigMap;
  onClose: () => void;
  onToggleEnable: (skillId: string) => void;
}

export function BundleExportModal({
  locale,
  open,
  enabledSkills,
  configMap,
  onClose,
  onToggleEnable,
}: BundleExportModalProps) {
  const [format, setFormat] = useState<BundleFormat>('agents-md');
  const [copied, setCopied] = useState(false);

  const t = MESSAGES[locale].bundleModal;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const content = generateBundleManifest(enabledSkills, configMap, format, locale);
  const filename = format === 'json' ? 'skills-manifest.json' : 'AGENTS.md';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownload = () => {
    const mimeType =
      format === 'json'
        ? 'application/json;charset=utf-8'
        : 'text/markdown;charset=utf-8';
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bundle-export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-slate-950/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[88vh] flex flex-col bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h2
              id="bundle-export-modal-title"
              className="text-lg font-semibold text-slate-950"
            >
              {t.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {t.subtitle(enabledSkills.length)}
            </p>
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

        <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/70 shrink-0">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setFormat('agents-md')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                format === 'agents-md'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {t.tabAgentsMd}
            </button>
            <button
              type="button"
              onClick={() => setFormat('json')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                format === 'json'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {t.tabJson}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>{t.copyContent}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 text-xs font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadFile(filename)}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {enabledSkills.length > 0 ? (
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">
                {t.includedListLabel}
              </p>
              <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg bg-white">
                {enabledSkills.map((skill) => (
                  <li
                    key={skill.id}
                    className="px-4 py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0 flex items-baseline gap-2">
                      <span className="font-medium text-slate-900 truncate">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-slate-400 truncate">
                        skills/{skill.slug}/SKILL.md
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleEnable(skill.id)}
                      aria-label={t.removeFromBundleAria(skill.name)}
                      className="text-xs text-slate-500 hover:text-red-600 transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.removeFromBundle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="p-5 rounded-lg border border-slate-200 bg-slate-50 text-center">
              <p className="text-sm font-medium text-slate-800">{t.emptyTitle}</p>
              <p className="text-xs text-slate-500 mt-1">{t.emptyDesc}</p>
            </div>
          )}

          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              {t.previewLabel(filename)}
            </p>
            <pre className="p-4 rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono leading-relaxed text-slate-800 overflow-x-auto whitespace-pre-wrap max-h-80">
              <code>{content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
