# AI Studio Max Mode Skills

Max Mode turns "it compiles, so it's done" into a closed loop: lock the acceptance criteria, unit-test the pure logic, build the whole feature set, audit it in a real browser, critique the result like a designer, then fix and re-verify.  
It targets what static checks miss — uncaught console errors, broken user journeys, layout and contrast defects, and regressions in flows you never touched.  
Use it when shipping a complete web app, a complex interactive workflow, or a critical refactor that needs the running page inspected before you call it finished.

Max Mode 把「编译过就算完成」换成一条闭环：先锁验收标准，给纯逻辑写单测，一次把功能做全，拉真实浏览器巡检，用设计师视角挑毛病，再定向修完复检。  
它专门收拾静态检查看不见的东西：控制台未捕获报错、断掉的用户路径、布局与对比度问题，还有改动顺带弄坏的旧流程。  
交付完整 Web 应用、复杂交互功能或关键重构时启用——这类活儿得盯着跑起来的页面才算数，编译日志不够。

An interactive skill hub for Google AI Studio Max Mode: browse, configure, and export agent skills as `SKILL.md` or an `AGENTS.md` bundle.

一个面向 Google AI Studio Max Mode 的交互式技能中枢：浏览、配置并导出 agent 技能，输出 `SKILL.md` 或 `AGENTS.md` 打包文件。

Built with Google AI Studio (Gemini) and modeled after its Max Mode delivery loop.

使用 Google AI Studio（Gemini）构建，交付流程对标其 Max Mode。

**Live demo / 在线访问：** https://openmylife.xyz/skill/aistudio-max-mode-skill/

---

## What this is / 这是什么

This repository contains two things: a React + Vite web app that works as a skill catalog, and the Markdown skills themselves. Each skill declares its phases, hard rules, tunable parameters, and trigger phrases, so it can be handed to an agent as executable instructions rather than a vague prompt.

这个仓库包含两部分：一个 React + Vite 的技能目录页面，以及技能本身的 Markdown 文件。每个技能都写清了执行阶段、硬性规则、可调参数和触发词，交给 Agent 时是可执行的说明书，不是一句含糊的提示词。

The Max Mode skill is the centerpiece. It replaces a compile-only pass with a closed loop: verification plan → pure-logic unit tests → complete build → live browser audit → senior design critique → targeted fix and re-verify.

Max Mode 是核心。它把「编译通过就算完成」换成一条闭环：验收计划 → 纯逻辑单测 → 一次完整构建 → 真实浏览器巡检 → 严格设计评审 → 定向修复复检。

## Local skills / 自研技能

Eight skills live in `skills/`, all authored here and fully bilingual in the UI.

`skills/` 下有 8 个技能，全部为本仓库原创，页面支持中英切换。

| Skill | Category / 分类 | Description / 说明 |
| --- | --- | --- |
| [max-mode](skills/max-mode/SKILL.md) | 核心模式 | Closed-loop delivery with real browser verification and severity-gated fixes. <br>深度交付与闭环验证：真机巡检 + 按严重度修完再交付。 |
| [frontend-craft](skills/frontend-craft/SKILL.md) | 设计系统 | Anti-template visual system: 60-30-10 color, zero pills, real typographic hierarchy. <br>高定前端视觉与防模板化规范：配色比例、禁用胶囊标签、层级清晰。 |
| [browser-inspector](skills/browser-inspector/SKILL.md) | 质量验证 | Headless Chromium flows with console, network, and viewport evidence. <br>自动化浏览器巡检：跑真实流程并采集控制台、网络与截图证据。 |
| [test-first-architect](skills/test-first-architect/SKILL.md) | 工程架构 | Pulls state machines and validators out of components into pure `node:test` modules. <br>纯逻辑解耦与单元测试驱动：让核心规则脱离 UI 独立可测。 |
| [api-contract-designer](skills/api-contract-designer/SKILL.md) | 工程架构 | Contract-first schemas, typed errors, explicit async state machines. <br>前后端接口契约与状态建模：先定契约，再写两侧代码。 |
| [security-baseline](skills/security-baseline/SKILL.md) | 安全合规 | Secrets in env, parameterized inputs, no raw HTML injection, server-side auth. <br>安全编码与权限边界审查：密钥、注入、越权三件套。 |
| [performance-profiler](skills/performance-profiler/SKILL.md) | 质量验证 | Sub-200ms interactions, compositor-only animation, isolated hot updates. <br>渲染性能与交互延迟预算：动画只碰 transform / opacity。 |
| [release-checklist](skills/release-checklist/SKILL.md) | 交付运维 | Pre-ship gate: type check, lint, production bundle, env audit, rollback path. <br>发布前全量巡检与回滚预案。 |

## External skills / 外部技能

Eighteen upstream skills are **not** part of this project. They live in a separate tree, `external-skills/`, and are copied verbatim from [Lumi-Script/AIStudio-Skills](https://github.com/Lumi-Script/AIStudio-Skills/) — Google AI Studio's built-in `system_skills` Markdown bundle. They are reference material only: the Hub UI does not list them, and the bundle export ignores them.

另外 18 个技能**不属于本项目**。它们放在独立的 `external-skills/` 目录，原样复制自 [Lumi-Script/AIStudio-Skills](https://github.com/Lumi-Script/AIStudio-Skills/)，也就是 Google AI Studio 内置的 `system_skills` Markdown 合集。这批只作参考：页面不展示，打包导出也不会带上它们。

Keeping them separate is deliberate. Upstream content changes on its own schedule; editing it in place would make the next sync a merge conflict. See [SOURCE.md](external-skills/SOURCE.md) for the attribution record and the three rules for that directory.

刻意分开是有原因的：上游会自己更新，就地改会让下次同步变成一团冲突。归属记录和该目录的三条约定写在 [SOURCE.md](external-skills/SOURCE.md)。

| Skill / 技能 | Covers / 用途 |
| --- | --- |
| [applet_seo](external-skills/AIStudio-Skills/system_skills/applet_seo/SKILL.md) | SEO meta, OpenGraph, Twitter cards, JSON-LD structured data. <br>页面 SEO 与社交分享卡片。 |
| [frontend_design](external-skills/AIStudio-Skills/system_skills/frontend_design/SKILL.md) | Design constitution across 10 domains (SaaS, e-commerce, 3D, games, editing). <br>跨 10 个场景的通用设计宪法，含 10 份参考手册。 |
| [gemini_api](external-skills/AIStudio-Skills/system_skills/gemini_api/SKILL.md) | Model selection and `@google/genai` patterns: streaming, function calling, grounding. <br>Gemini SDK 用法与选型。 |
| [gemini_interactions_api](external-skills/AIStudio-Skills/system_skills/gemini_interactions_api/SKILL.md) | Antigravity agent, Deep Research, Omni models, Live API. <br>交互式 Agent 与实时音视频能力，含 6 份参考。 |
| [image_generation](external-skills/AIStudio-Skills/system_skills/image_generation/SKILL.md) | Image strategy: tools vs assets vs placeholders, runtime generation. <br>配图策略与运行时生图。 |
| [shadcn](external-skills/AIStudio-Skills/system_skills/shadcn/SKILL.md) | shadcn/ui CLI initialization, components, registries, theming. <br>shadcn/ui 组件库接入。 |
| [pwa_integration](external-skills/AIStudio-Skills/system_skills/pwa_integration/SKILL.md) | Manifest, service worker, offline caching, install prompts. <br>PWA 离线与可安装能力。 |
| [realtime_guidelines](external-skills/AIStudio-Skills/system_skills/realtime_guidelines/SKILL.md) | Server-authoritative state, WebSockets, collaborative canvases. <br>实时协作与多人画布架构。 |
| [oauth](external-skills/AIStudio-Skills/system_skills/oauth/SKILL.md) | Third-party OAuth inside the preview iframe: redirects, cookies. <br>预览环境下的第三方登录。 |
| [workspace_integration](external-skills/AIStudio-Skills/system_skills/workspace_integration/SKILL.md) | Drive, Docs, Sheets, Calendar, Gmail and 9 more Google Workspace APIs. <br>Google Workspace 全家桶接入，含 14 份参考。 |
| [firebase-integration-rpc](external-skills/AIStudio-Skills/system_skills/firebase-integration-rpc/SKILL.md) | Firestore + Auth with hardened security rules. <br>Firebase 接入与安全规则。 |
| [cloudsql-setup](external-skills/AIStudio-Skills/system_skills/cloudsql-setup/SKILL.md) | Provision Cloud SQL (PostgreSQL) with Firebase Auth. <br>Cloud SQL 初始化。 |
| [cloudsql-update-schema](external-skills/AIStudio-Skills/system_skills/cloudsql-update-schema/SKILL.md) | Sync schema from `src/db/schema.ts` via Drizzle. <br>Drizzle 表结构同步。 |
| [cloudsql-execute-sql](external-skills/AIStudio-Skills/system_skills/cloudsql-execute-sql/SKILL.md) | Guard-railed DQL/DML execution, with explicit do-not-use rules. <br>受限的 SQL 查询与写入。 |
| [github_import_migration](external-skills/AIStudio-Skills/system_skills/github_import_migration/SKILL.md) | Execute-first triage for imported repos (Web, Android). <br>导入项目的迁移分流，含 2 份参考。 |
| [github_import_rewrite](external-skills/AIStudio-Skills/system_skills/github_import_rewrite/SKILL.md) | Cross-framework rewrite preserving business logic. <br>跨框架重写。 |
| [google_maps_platform_ghp_integration](external-skills/AIStudio-Skills/system_skills/google_maps_platform_ghp_integration/SKILL.md) | Maps APIs across Web, Android, iOS plus modern replacements. <br>Google 地图平台接入。 |
| [focus_mode](external-skills/AIStudio-Skills/system_skills/focus_mode/SKILL.md) | Responding to UI element selection metadata from the editor. <br>编辑器元素选中模式。 |

## Layout / 目录结构

```
aistudio-max-mode-skill/
├─ src/                       # Hub UI: React 19 + Vite + Tailwind 4
│  ├─ data/defaultSkills.ts   # 8 local skills (zh source of truth)
│  └─ data/defaultSkillsEn.ts # English translations
├─ skills/                    # generated SKILL.md per local skill
├─ external-skills/           # third-party, never mixed with skills/
│  ├─ SOURCE.md               # attribution record
│  └─ AIStudio-Skills/        # upstream snapshot
├─ scripts/export-skills.mjs  # regenerate skills/*/SKILL.md
├─ dist/                      # production build (served online)
└─ metadata.json              # AI Studio app manifest
```

Local content and upstream content are two trees, not two folders under one tree. That is the point of the split.

自研内容和上游内容是两个平级的树，不是同一棵树下的两个文件夹。这样分开才有意义。

## Getting started / 本地运行

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # outputs dist/
npm run lint       # tsc --noEmit
node scripts/export-skills.mjs   # regenerate skills/*/SKILL.md from src/data
```

No API key is required. The Hub is a static catalog: it reads local TypeScript data, keeps state in `localStorage`, and ships nothing to a backend.

不需要 API Key。页面是纯静态目录：读本地 TypeScript 数据，状态存 `localStorage`，没有后端调用。

## Exporting / 导出

Open **Export bundle** in the sidebar. Only skills you have enabled are included.

侧边栏点 **导出打包**，只包含你启用的技能。

- `AGENTS.md` — a single Markdown file with every enabled skill's rules and phases inlined, ready to drop into a repo root.
- `skills-manifest.json` — the same content as structured data, for scripted pipelines.

- `AGENTS.md`：把所有已启用技能的规则和阶段合并成一份 Markdown，丢进仓库根目录即可。
- `skills-manifest.json`：同样内容的结构化版本，方便脚本处理。

## Attribution / 来源声明

Local skills (`skills/`, `src/data/`) are original work of this repository.

自研技能（`skills/`、`src/data/`）为本仓库原创。

External skills (`external-skills/`) come from [Lumi-Script/AIStudio-Skills](https://github.com/Lumi-Script/AIStudio-Skills/), which packages Google AI Studio's built-in system skills. Unmodified, reference only. No license file ships with the upstream snapshot — confirm with the upstream author before commercial use.

外部技能（`external-skills/`）来自 [Lumi-Script/AIStudio-Skills](https://github.com/Lumi-Script/AIStudio-Skills/)，其内容是 Google AI Studio 内置系统技能的整理版。未作任何修改，仅作参考。上游快照未附带许可证文件，商业使用前请与上游作者确认。

## License / 许可协议

Original work in this repository — the Hub app (`src/`, `index.html`, `scripts/`), the local skills (`skills/`), and this documentation — is released under the **MIT License**. Fork it, remix it, ship it commercially; just keep the copyright notice.

本仓库的原创部分——Hub 页面（`src/`、`index.html`、`scripts/`）、自研技能（`skills/`）以及这些文档——采用 **MIT 协议**。fork、改造、商用都可以，保留版权声明即可。

`external-skills/` is **not** covered by this license. Those files remain under whatever terms their upstream ships with, and the MIT grant above does not extend to them. Read [SOURCE.md](external-skills/SOURCE.md) before reusing any of it.

`external-skills/` **不在本次授权范围内**。那批文件沿用上游条款，上面的 MIT 授权不及于它们。复用前请先看 [SOURCE.md](external-skills/SOURCE.md)。

```
MIT License

Copyright (c) 2026 muamu

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Google AI Studio and Gemini are trademarks of Google LLC. This project is an independent work: it is not affiliated with, sponsored by, or endorsed by Google.

Google AI Studio 与 Gemini 是 Google LLC 的商标。本项目为独立作品，与 Google 无隶属关系，也未获其赞助或背书。
