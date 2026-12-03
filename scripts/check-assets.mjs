import { readdirSync, readFileSync, statSync } from 'node:fs';

const source = new URL('../src/', import.meta.url);
const assets = new URL('../public/assets/', import.meta.url);
const expected = new Set();
for (const file of readdirSync(source).filter((name) => name.endsWith('.jsx'))) {
  const contents = readFileSync(new URL(file, source), 'utf8');
  for (const [, name] of contents.matchAll(/BASE_URL\}assets\/([\w.-]+)/g)) {
    expected.add(name);
  }
}

const missing = [...expected].filter((name) => !statSync(new URL(name, assets), { throwIfNoEntry: false })?.size);
if (missing.length) {
  console.error(`Missing ${missing.length} of ${expected.size} Figma assets:\n${missing.join('\n')}`);
  process.exitCode = 1;
}
