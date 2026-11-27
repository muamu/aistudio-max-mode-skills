# External Skills — Source & Attribution

This directory holds third-party skills that are **not authored in this repository**. They are kept in a separate tree so that upstream content and local content never mix.

本目录存放**非本仓库原创**的第三方技能。刻意与自研 `skills/` 目录分开存放，避免上游内容与本地内容混在一起。

| Field | Value |
| --- | --- |
| Upstream repository | https://github.com/Lumi-Script/AIStudio-Skills/ |
| Local path | `external-skills/AIStudio-Skills/` |
| Content origin | Google AI Studio built-in `system_skills` (Markdown bundle) |
| Snapshot date | 2026-11-27 |
| Files | 18 skills (`SKILL.md`) + 32 reference guides |
| Local modifications | None. Files are byte-for-byte copies. |

## Rules for this directory

1. **Do not edit upstream files.** If a fix is needed, either fork upstream or add a note in this file — never patch in place, so a future sync stays clean.
2. **Do not move files into `skills/`.** Local skills and external skills stay in two separate trees on purpose.
3. **Nothing here is exported by the Hub.** The `skills/` bundle export and the Hub UI only read `src/data/defaultSkills.ts`.

本目录的三条约定：

1. **不改上游文件。** 需要修正就 fork 上游或在本文档记录，绝不就地修改，保证以后整目录同步是干净的。
2. **不往 `skills/` 里挪。** 自研与外部技能保持两棵独立的树。
3. **Hub 不导出这里的内容。** 打包导出与页面只读 `src/data/defaultSkills.ts`。

## Updating

Replace the whole `external-skills/AIStudio-Skills/` folder with a fresh upstream copy, then update the snapshot date above and re-check the counts.

更新方式：用上游新版本整目录替换 `external-skills/AIStudio-Skills/`，然后改上表的快照日期并重新核对数量。

## License

The upstream repository does not ship an explicit license file in the snapshot. Content originates from Google AI Studio system skills and is redistributed here for reference only. Check with the upstream author before using it commercially.

上游快照中未包含明确的许可证文件。内容源自 Google AI Studio 内置技能，此处仅作参考性收录。商业使用前请与上游作者确认。
