import fs from 'node:fs';
import module from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Resolve extensionless relative TypeScript imports so Node can load src/* directly.
module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !path.extname(specifier) &&
      context.parentURL
    ) {
      const parentPath = fileURLToPath(context.parentURL);
      const candidate = path.resolve(path.dirname(parentPath), `${specifier}.ts`);
      if (fs.existsSync(candidate)) {
        return { url: pathToFileURL(candidate).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
});

const { DEFAULT_SKILLS } = await import(
  pathToFileURL(path.join(ROOT_DIR, 'src/data/defaultSkills.ts')).href
);
const { generateSkillMarkdown } = await import(
  pathToFileURL(path.join(ROOT_DIR, 'src/utils/skillEngine.ts')).href
);

const SKILLS_DIR = path.join(ROOT_DIR, 'skills');
fs.mkdirSync(SKILLS_DIR, { recursive: true });

for (const skill of DEFAULT_SKILLS) {
  const skillDir = path.join(SKILLS_DIR, skill.slug);
  fs.mkdirSync(skillDir, { recursive: true });
  const markdown = generateSkillMarkdown(skill, undefined, 'en');
  const outPath = path.join(skillDir, 'SKILL.md');
  fs.writeFileSync(outPath, `${markdown.trimEnd()}\n`, 'utf8');
  console.log(`Generated: ${path.relative(ROOT_DIR, outPath)}`);
}
