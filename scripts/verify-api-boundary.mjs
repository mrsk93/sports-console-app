import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const sourceRoot = join(projectRoot, 'src', 'app');
const forbiddenBackendHost = 'buzzer-game-moderation-backend.vercel.app';

async function collectTypeScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectTypeScriptFiles(entryPath)));
    } else if (entry.name.endsWith('.ts') && !entry.name.endsWith('.spec.ts')) {
      files.push(entryPath);
    }
  }

  return files;
}

const sourceFiles = await collectTypeScriptFiles(sourceRoot);
const violations = [];

for (const file of sourceFiles) {
  const contents = await readFile(file, 'utf8');
  if (contents.includes(forbiddenBackendHost)) {
    violations.push(relative(projectRoot, file));
  }
}

if (violations.length > 0) {
  throw new Error(`Backend host is hardcoded outside environments: ${violations.join(', ')}`);
}

console.log(`API boundary verified across ${sourceFiles.length} application files.`);
