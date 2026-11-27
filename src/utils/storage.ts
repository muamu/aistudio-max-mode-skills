import type { Skill, SkillConfigMap } from '../types/skill';
import type { Locale } from '../i18n/messages';

const STORAGE_KEYS = {
  ENABLED_IDS: 'skillhub_enabled_ids_v1',
  CONFIG_MAP: 'skillhub_config_map_v1',
  CUSTOM_SKILLS: 'skillhub_custom_skills_v1',
  LOCALE: 'skillhub_locale_v1',
} as const;

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function loadLocale(): Locale {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.LOCALE);
    if (raw === 'en' || raw === 'zh') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'zh';
}

export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.LOCALE, locale);
  } catch {
    // Ignore storage errors
  }
}

export function loadEnabledSkillIds(defaultIds: string[]): string[] {
  const stored = safeReadJson<unknown>(STORAGE_KEYS.ENABLED_IDS, null);
  if (Array.isArray(stored) && stored.every((item) => typeof item === 'string')) {
    return stored;
  }
  return defaultIds;
}

export function saveEnabledSkillIds(ids: string[]): void {
  safeWriteJson(STORAGE_KEYS.ENABLED_IDS, ids);
}

export function loadSkillConfigMap(): SkillConfigMap {
  const stored = safeReadJson<unknown>(STORAGE_KEYS.CONFIG_MAP, null);
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
    return stored as SkillConfigMap;
  }
  return {};
}

export function saveSkillConfigMap(configMap: SkillConfigMap): void {
  safeWriteJson(STORAGE_KEYS.CONFIG_MAP, configMap);
}

export function loadCustomSkills(): Skill[] {
  const stored = safeReadJson<unknown>(STORAGE_KEYS.CUSTOM_SKILLS, null);
  if (Array.isArray(stored)) {
    return stored as Skill[];
  }
  return [];
}

export function saveCustomSkills(skills: Skill[]): void {
  safeWriteJson(STORAGE_KEYS.CUSTOM_SKILLS, skills);
}
