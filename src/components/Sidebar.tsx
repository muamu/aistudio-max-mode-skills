import {
  CheckCircle2,
  Download,
  FolderPlus,
  Languages,
  Layers,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/defaultSkills';
import { CATEGORY_LABELS, MESSAGES, type Locale } from '../i18n/messages';
import type { HubView, SkillCategory } from '../types/skill';

interface SidebarProps {
  locale: Locale;
  activeView: HubView;
  selectedCategory: SkillCategory | 'all';
  totalCount: number;
  enabledCount: number;
  customCount: number;
  categoryCounts: Record<SkillCategory, number>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onChangeLocale: (locale: Locale) => void;
  onSelectView: (view: HubView) => void;
  onSelectCategory: (category: SkillCategory | 'all') => void;
  onOpenExportBundle: () => void;
}

export function Sidebar({
  locale,
  activeView,
  selectedCategory,
  totalCount,
  enabledCount,
  customCount,
  categoryCounts,
  mobileOpen,
  onCloseMobile,
  onChangeLocale,
  onSelectView,
  onSelectCategory,
  onOpenExportBundle,
}: SidebarProps) {
  const t = MESSAGES[locale].sidebar;
  const catLabels = CATEGORY_LABELS[locale];

  const navItems: {
    id: HubView;
    label: string;
    count?: number;
    icon: typeof Layers;
  }[] = [
    { id: 'all', label: t.allSkills, count: totalCount, icon: Layers },
    { id: 'max-mode', label: t.maxModeSpotlight, icon: SlidersHorizontal },
    { id: 'enabled', label: t.enabledSkills, count: enabledCount, icon: CheckCircle2 },
    { id: 'custom', label: t.customSkills, count: customCount, icon: FolderPlus },
  ];

  const handleNavClick = (view: HubView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const handleCategoryClick = (category: SkillCategory | 'all') => {
    onSelectCategory(category);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200">
      <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200 shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('all')}
          className="text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
        >
          Skill Hub
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.closeNavAria}
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5 space-y-7">
        <nav aria-label={t.workspaceViews}>
          <p className="px-3 mb-2 text-xs font-medium text-slate-500">
            {t.workspaceViews}
          </p>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-blue-600' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span
                        className={`text-xs font-mono tabular-nums shrink-0 ${
                          isActive ? 'text-blue-700' : 'text-slate-400'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-slate-100 pt-5">
          <p className="px-3 mb-2 text-xs font-medium text-slate-500">
            {t.filterByDomain}
          </p>
          <ul className="space-y-0.5">
            <li>
              <button
                type="button"
                onClick={() => handleCategoryClick('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  selectedCategory === 'all' && activeView !== 'max-mode'
                    ? 'bg-slate-100 font-medium text-slate-950'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{t.allDomains}</span>
                <span className="text-xs font-mono tabular-nums text-slate-400">
                  {totalCount}
                </span>
              </button>
            </li>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected =
                selectedCategory === category && activeView !== 'max-mode';
              return (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isSelected
                        ? 'bg-slate-100 font-medium text-slate-950'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span>{catLabels[category]}</span>
                    <span className="text-xs font-mono tabular-nums text-slate-400">
                      {categoryCounts[category] ?? 0}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-slate-200 bg-white shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap">
            <Languages className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span>{MESSAGES[locale].languageLabel}</span>
          </span>
          <div
            role="group"
            aria-label={MESSAGES[locale].languageLabel}
            className="inline-flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-md"
          >
            <button
              type="button"
              onClick={() => onChangeLocale('zh')}
              aria-pressed={locale === 'zh'}
              className={`px-2.5 py-1 rounded-sm text-xs font-medium transition-colors whitespace-nowrap ${
                locale === 'zh'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => onChangeLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-2.5 py-1 rounded-sm text-xs font-medium transition-colors whitespace-nowrap ${
                locale === 'en'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-200 bg-slate-50/70 shrink-0">
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-xs font-medium text-slate-600">
            {t.activeBundleLabel}
          </span>
          <span className="text-xs font-mono tabular-nums text-slate-900 font-medium">
            {t.enabledCountSuffix(enabledCount)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            onOpenExportBundle();
            onCloseMobile();
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 hover:bg-slate-100 hover:border-slate-400 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Download className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
          <span>{t.exportBundle}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
