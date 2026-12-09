import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const excluded = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage', 'playwright-report', 'test-results']);
const failures = [];

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (excluded.has(entry.name) || entry.isSymbolicLink()) return [];
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

const markdown = files(root).filter((path) => path.endsWith('.md'));
for (const path of markdown) {
  const text = readFileSync(path, 'utf8');
  // Check relative file targets, not remote availability or heading anchors.
  const withoutCode = text.replace(/```[^\n]*\n[\s\S]*?```/g, '');
  const targets = [
    ...Array.from(withoutCode.matchAll(/\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g), (match) => match[1]),
    ...Array.from(withoutCode.matchAll(/^\[[^\]]+\]:\s*(\S+)/gm), (match) => match[1]),
  ];
  for (const target of targets) {
    if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target) || target.includes('<')) continue;
    const file = target.split(/[?#]/)[0];
    if (file && !existsSync(resolve(dirname(path), file))) {
      failures.push(`${relative(root, path)}: missing relative link ${target}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked relative links in ${markdown.length} Markdown files.`);
}
