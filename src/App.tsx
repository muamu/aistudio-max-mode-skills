import { useEffect, useMemo, useState } from 'react';
import { Menu, Plus, Search, X } from 'lucide-react';
import {
  DEFAULT_ENABLED_SKILL_IDS,
  DEFAULT_SKILLS,
  SKILL_CATEGORIES,
} from './data/defaultSkills';
import { localizeSkill } from './data/defaultSkillsEn';
import { CATEGORY_LABELS, MESSAGES, type Locale } from './i18n/messages';
import type {
  CustomSkillFormInput,
  HubView,
  Skill,
  SkillCategory,
  SkillConfigMap,
  SortMode,
} from './types/skill';
import {
  buildCustomSkillFromInput,
  duplicateSkillAsCustom,
  filterAndSortSkills,
} from './utils/skillEngine';
import {
  loadCustomSkills,
  loadEnabledSkillIds,
  loadLocale,
  loadSkillConfigMap,
  saveCustomSkills,
  saveEnabledSkillIds,
  saveLocale,
  saveSkillConfigMap,
} from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { MaxModeSpotlight } from './components/MaxModeSpotlight';
import { SkillCard } from './components/SkillCard';
import {
  SkillDetailView,
  type SkillDetailTab,
} from './components/SkillDetailView';
import { CreateSkillModal } from './components/CreateSkillModal';
import { BundleExportModal } from './components/BundleExportModal';

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => loadLocale());
  const [customSkills, setCustomSkills] = useState<Skill[]>(() =>
    loadCustomSkills()
  );
  const [enabledIdsList, setEnabledIdsList] = useState<string[]>(() =>
    loadEnabledSkillIds(DEFAULT_ENABLED_SKILL_IDS)
  );
  const [configMap, setConfigMap] = useState<SkillConfigMap>(() =>
    loadSkillConfigMap()
  );

  const [activeView, setActiveView] = useState<HubView>('all');
  const [selectedCategory, setSelectedCategory] = useState<
    SkillCategory | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('recommended');

  const [inspectedSkillId, setInspectedSkillId] = useState<string | null>(null);
  const [detailInitialTab, setDetailInitialTab] =
    useState<SkillDetailTab>('overview');

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [bundleModalOpen, setBundleModalOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const msg = MESSAGES[locale];

  useEffect(() => {
    saveLocale(locale);
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
    document.title = MESSAGES[locale].docTitle;
  }, [locale]);

  useEffect(() => {
    saveCustomSkills(customSkills);
  }, [customSkills]);

  useEffect(() => {
    saveEnabledSkillIds(enabledIdsList);
  }, [enabledIdsList]);

  useEffect(() => {
    saveSkillConfigMap(configMap);
  }, [configMap]);

  const showNotice = (message: string) => {
    setStatusNotice(message);
  };

  useEffect(() => {
    if (!statusNotice) return;
    const timer = window.setTimeout(() => setStatusNotice(null), 2600);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  const allSkills = useMemo(
    () =>
      [...DEFAULT_SKILLS, ...customSkills].map((skill) =>
        localizeSkill(skill, locale)
      ),
    [customSkills, locale]
  );

  const enabledIdsSet = useMemo(
    () => new Set(enabledIdsList),
    [enabledIdsList]
  );

  const maxModeSkill = useMemo(
    () =>
      allSkills.find((s) => s.id === 'max-mode') ??
      localizeSkill(DEFAULT_SKILLS[0], locale),
    [allSkills, locale]
  );

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<SkillCategory, number>;
    for (const category of SKILL_CATEGORIES) {
      counts[category] = 0;
    }
    for (const skill of allSkills) {
      counts[skill.category] = (counts[skill.category] ?? 0) + 1;
    }
    return counts;
  }, [allSkills]);

  const visibleSkills = useMemo(
    () =>
      filterAndSortSkills(allSkills, {
        view: activeView,
        category: selectedCategory,
        searchQuery,
        enabledIds: enabledIdsSet,
        sortMode,
        locale,
      }),
    [
      allSkills,
      activeView,
      selectedCategory,
      searchQuery,
      enabledIdsSet,
      sortMode,
      locale,
    ]
  );

  const enabledSkills = useMemo(
    () => allSkills.filter((skill) => enabledIdsSet.has(skill.id)),
    [allSkills, enabledIdsSet]
  );

  const inspectedSkill = useMemo(() => {
    if (activeView === 'max-mode') return maxModeSkill;
    if (!inspectedSkillId) return null;
    return allSkills.find((s) => s.id === inspectedSkillId) ?? null;
  }, [activeView, inspectedSkillId, allSkills, maxModeSkill]);

  const handleSelectView = (view: HubView) => {
    setActiveView(view);
    setInspectedSkillId(null);
    if (view === 'max-mode') {
      setDetailInitialTab('overview');
    }
  };

  const handleSelectCategory = (category: SkillCategory | 'all') => {
    setSelectedCategory(category);
    if (activeView === 'max-mode') {
      setActiveView('all');
    }
    setInspectedSkillId(null);
  };

  const handleToggleEnable = (skillId: string) => {
    const target = allSkills.find((s) => s.id === skillId);
    setEnabledIdsList((prev) => {
      const exists = prev.includes(skillId);
      const next = exists
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId];
      if (target) {
        showNotice(
          exists
            ? msg.notices.disabled(target.name)
            : msg.notices.enabled(target.name)
        );
      }
      return next;
    });
  };

  const handleInspectSkill = (
    skillId: string,
    tab: SkillDetailTab = 'overview'
  ) => {
    setDetailInitialTab(tab);
    if (skillId === 'max-mode' && activeView === 'max-mode') {
      return;
    }
    setInspectedSkillId(skillId);
  };

  const handleUpdateParam = (
    skillId: string,
    key: string,
    value: string | number | boolean
  ) => {
    setConfigMap((prev) => ({
      ...prev,
      [skillId]: {
        ...(prev[skillId] ?? {}),
        [key]: value,
      },
    }));
  };

  const handleResetParams = (skillId: string) => {
    setConfigMap((prev) => {
      const next = { ...prev };
      delete next[skillId];
      return next;
    });
    showNotice(msg.notices.resetDefaults);
  };

  const handleCreateCustomSkill = (input: CustomSkillFormInput) => {
    const created = buildCustomSkillFromInput(input, locale);
    setCustomSkills((prev) => [created, ...prev]);
    setEnabledIdsList((prev) =>
      prev.includes(created.id) ? prev : [...prev, created.id]
    );
    setActiveView('custom');
    setSelectedCategory('all');
    setSearchQuery('');
    setInspectedSkillId(null);
    showNotice(msg.notices.createdCustom(created.name));
  };

  const handleDuplicateSkill = (source: Skill) => {
    const existingSlugs = allSkills.map((s) => s.slug);
    const cloned = duplicateSkillAsCustom(source, existingSlugs, locale);
    setCustomSkills((prev) => [cloned, ...prev]);
    if (configMap[source.id]) {
      setConfigMap((prev) => ({
        ...prev,
        [cloned.id]: { ...prev[source.id] },
      }));
    }
    setActiveView('custom');
    setInspectedSkillId(cloned.id);
    setDetailInitialTab('config');
    showNotice(msg.notices.duplicated(source.name));
  };

  const handleDeleteCustomSkill = (skillId: string) => {
    const target = customSkills.find((s) => s.id === skillId);
    setCustomSkills((prev) => prev.filter((s) => s.id !== skillId));
    setEnabledIdsList((prev) => prev.filter((id) => id !== skillId));
    setConfigMap((prev) => {
      const next = { ...prev };
      delete next[skillId];
      return next;
    });
    setInspectedSkillId(null);
    if (target) {
      showNotice(msg.notices.deletedCustom(target.name));
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    if (activeView === 'enabled' && enabledIdsList.length === 0) {
      setActiveView('all');
    }
  };

  const breadcrumbTrail = useMemo(() => {
    const rootLabel = 'Skill Hub';
    if (activeView === 'max-mode') {
      return [rootLabel, msg.topbar.maxModeTopic];
    }
    const viewLabel =
      activeView === 'enabled'
        ? msg.topbar.enabledSkills
        : activeView === 'custom'
          ? msg.topbar.customSkills
          : msg.topbar.directory;
    if (inspectedSkill) {
      return [rootLabel, viewLabel, inspectedSkill.name];
    }
    if (selectedCategory !== 'all') {
      return [rootLabel, viewLabel, CATEGORY_LABELS[locale][selectedCategory]];
    }
    return [rootLabel, viewLabel];
  }, [activeView, inspectedSkill, selectedCategory, locale, msg.topbar]);

  const showSpotlight =
    !inspectedSkill &&
    activeView === 'all' &&
    selectedCategory === 'all' &&
    searchQuery.trim() === '';

  const gridSkills = useMemo(() => {
    if (showSpotlight && sortMode === 'recommended') {
      return visibleSkills.filter((skill) => skill.id !== maxModeSkill.id);
    }
    return visibleSkills;
  }, [showSpotlight, sortMode, visibleSkills, maxModeSkill.id]);

  const directoryHeading =
    activeView === 'enabled'
      ? msg.directory.headingEnabled
      : activeView === 'custom'
        ? msg.directory.headingCustom
        : selectedCategory === 'all'
          ? msg.directory.headingAll
          : msg.directory.headingCategory(
              CATEGORY_LABELS[locale][selectedCategory]
            );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar
        locale={locale}
        activeView={activeView}
        selectedCategory={selectedCategory}
        totalCount={allSkills.length}
        enabledCount={enabledSkills.length}
        customCount={customSkills.length}
        categoryCounts={categoryCounts}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        onChangeLocale={setLocale}
        onSelectView={handleSelectView}
        onSelectCategory={handleSelectCategory}
        onOpenExportBundle={() => setBundleModalOpen(true)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label={msg.sidebar.openNavAria}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <nav aria-label={msg.topbar.breadcrumbNavAria} className="min-w-0">
              <ol className="flex items-center gap-2 text-sm truncate">
                {breadcrumbTrail.map((crumb, idx) => {
                  const isLast = idx === breadcrumbTrail.length - 1;
                  return (
                    <li
                      key={`${crumb}-${idx}`}
                      className="flex items-center gap-2 min-w-0"
                    >
                      {idx > 0 && (
                        <span className="text-slate-300" aria-hidden="true">
                          /
                        </span>
                      )}
                      <span
                        className={
                          isLast
                            ? 'font-semibold text-slate-950 truncate'
                            : 'text-slate-500 whitespace-nowrap'
                        }
                      >
                        {crumb}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{msg.topbar.newSkill}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-6xl w-full mx-auto space-y-8">
          {statusNotice && (
            <div
              role="status"
              aria-live="polite"
              className="px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50 text-xs sm:text-sm font-medium text-blue-900 flex items-center justify-between gap-3"
            >
              <span>{statusNotice}</span>
              <button
                type="button"
                onClick={() => setStatusNotice(null)}
                aria-label={msg.notices.closeNoticeAria}
                className="text-blue-700 hover:text-blue-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {inspectedSkill ? (
            <SkillDetailView
              locale={locale}
              skill={inspectedSkill}
              enabled={enabledIdsSet.has(inspectedSkill.id)}
              paramOverrides={configMap[inspectedSkill.id]}
              initialTab={detailInitialTab}
              showBackButton={activeView !== 'max-mode'}
              onBack={() => setInspectedSkillId(null)}
              onToggleEnable={handleToggleEnable}
              onUpdateParam={handleUpdateParam}
              onResetParams={handleResetParams}
              onDuplicateSkill={handleDuplicateSkill}
              onDeleteSkill={handleDeleteCustomSkill}
            />
          ) : (
            <>
              {showSpotlight && (
                <MaxModeSpotlight
                  locale={locale}
                  skill={maxModeSkill}
                  enabled={enabledIdsSet.has(maxModeSkill.id)}
                  paramOverrides={configMap[maxModeSkill.id]}
                  onToggleEnable={handleToggleEnable}
                  onInspect={handleInspectSkill}
                />
              )}

              <section aria-labelledby="directory-section-heading" className="space-y-5">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <div>
                    <h1
                      id="directory-section-heading"
                      className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950"
                    >
                      {directoryHeading}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 tabular-nums">
                      {showSpotlight && sortMode === 'recommended'
                        ? msg.directory.subtitleWithSpotlight(
                            visibleSkills.length,
                            gridSkills.length,
                            enabledSkills.length
                          )
                        : msg.directory.subtitleStandard(
                            visibleSkills.length,
                            enabledSkills.length
                          )}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="relative">
                      <label htmlFor="skill-search-input" className="sr-only">
                        {msg.directory.searchLabel}
                      </label>
                      <Search
                        className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="skill-search-input"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={msg.directory.searchPlaceholder}
                        className="w-full sm:w-64 h-10 pl-9 pr-8 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label={msg.directory.clearSearchAria}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <div
                      role="group"
                      aria-label={msg.directory.sortGroupAria}
                      className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto"
                    >
                      {(
                        [
                          { id: 'recommended', label: msg.directory.sortRecommended },
                          { id: 'enabled-first', label: msg.directory.sortEnabledFirst },
                          { id: 'name', label: msg.directory.sortName },
                        ] as { id: SortMode; label: string }[]
                      ).map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSortMode(option.id)}
                          aria-pressed={sortMode === option.id}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            sortMode === option.id
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {gridSkills.length > 0 ? (
                  <div
                    data-testid="skills-grid"
                    className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
                  >
                    {gridSkills.map((skill) => (
                      <SkillCard
                        key={skill.id}
                        locale={locale}
                        skill={skill}
                        enabled={enabledIdsSet.has(skill.id)}
                        paramOverrides={configMap[skill.id]}
                        onToggleEnable={handleToggleEnable}
                        onInspect={(id) => handleInspectSkill(id, 'overview')}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-xl px-6 py-14 text-center">
                    <h2 className="text-base font-semibold text-slate-900">
                      {activeView === 'custom' && customSkills.length === 0
                        ? msg.directory.emptyCustomTitle
                        : msg.directory.emptySearchTitle}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1.5 max-w-md mx-auto">
                      {activeView === 'custom' && customSkills.length === 0
                        ? msg.directory.emptyCustomDesc
                        : msg.directory.emptySearchDesc}
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-3">
                      {activeView === 'custom' && customSkills.length === 0 ? (
                        <button
                          type="button"
                          onClick={() => setCreateModalOpen(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>{msg.directory.emptyCustomCta}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          {msg.directory.emptySearchCta}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </div>

      <CreateSkillModal
        locale={locale}
        open={createModalOpen}
        existingSlugs={allSkills.map((s) => s.slug)}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreateCustomSkill}
      />

      <BundleExportModal
        locale={locale}
        open={bundleModalOpen}
        enabledSkills={enabledSkills}
        configMap={configMap}
        onClose={() => setBundleModalOpen(false)}
        onToggleEnable={handleToggleEnable}
      />
    </div>
  );
}
