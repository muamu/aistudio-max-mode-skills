export type SkillCategory =
  | '核心模式'
  | '质量验证'
  | '工程架构'
  | '设计系统'
  | '安全合规'
  | '交付运维';

export type SkillParamType = 'boolean' | 'select' | 'number';

export interface SkillParamOption {
  value: string;
  label: string;
}

export interface SkillParam {
  key: string;
  label: string;
  description: string;
  type: SkillParamType;
  defaultValue: string | number | boolean;
  options?: SkillParamOption[];
  min?: number;
  max?: number;
  unit?: string;
}

export interface SkillPhase {
  id: string;
  title: string;
  objective: string;
  deliverable: string;
  gate: string;
}

export interface SkillRule {
  id: string;
  kind: 'must' | 'never';
  text: string;
}

export interface SkillSpecSection {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  codeExample?: {
    language: string;
    caption: string;
    code: string;
  };
}

export interface Skill {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: SkillCategory;
  author: string;
  version: string;
  updatedAt: string;
  featured?: boolean;
  isBuiltIn: boolean;
  summary: string;
  whenToUse: string;
  triggers: string[];
  phases: SkillPhase[];
  rules: SkillRule[];
  params: SkillParam[];
  specSections?: SkillSpecSection[];
  examplePrompt: string;
}

export type SkillParamValues = Record<string, string | number | boolean>;
export type SkillConfigMap = Record<string, SkillParamValues>;

export type HubView = 'all' | 'max-mode' | 'enabled' | 'custom';
export type SortMode = 'recommended' | 'name' | 'enabled-first';
export type BundleFormat = 'agents-md' | 'json';

export interface CustomSkillPhaseInput {
  title: string;
  objective: string;
  deliverable: string;
  gate: string;
}

export interface CustomSkillFormInput {
  name: string;
  slug: string;
  subtitle: string;
  category: SkillCategory;
  summary: string;
  whenToUse: string;
  triggersText: string;
  phases: CustomSkillPhaseInput[];
  mustRulesText: string;
  neverRulesText: string;
  examplePrompt: string;
}

export interface CustomSkillValidationErrors {
  name?: string;
  slug?: string;
  summary?: string;
  phases?: string;
}
