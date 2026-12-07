import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';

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

function readYaml(text, label) {
  const doc = parseDocument(text, { uniqueKeys: true });
  assert.equal(doc.errors.length, 0, `${label}: invalid YAML`);
  return doc.toJS();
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

const skillsRoot = join(root, '.agents', 'skills');
const skills = readdirSync(skillsRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory());
for (const skill of skills) {
  try {
    const path = join(skillsRoot, skill.name, 'SKILL.md');
    const text = readFileSync(path, 'utf8');
    const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    assert.ok(match, `${skill.name}: missing frontmatter`);
    const meta = readYaml(match[1], skill.name);
    assert.deepEqual(Object.keys(meta).sort(), ['description', 'name']);
    assert.equal(meta.name, skill.name);
    assert.match(meta.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(meta.name.length <= 64);
    assert.ok(typeof meta.description === 'string' && meta.description.trim().length > 0);
    assert.ok(!/\[TODO|TODO:/i.test(text), `${skill.name}: incomplete scaffold`);
    const ui = readYaml(readFileSync(join(skillsRoot, skill.name, 'agents', 'openai.yaml'), 'utf8'), skill.name);
    assert.ok(ui.interface?.display_name?.trim());
    assert.ok(ui.interface.short_description.length >= 25 && ui.interface.short_description.length <= 64);
    assert.ok(ui.interface.default_prompt.includes(`$${skill.name}`));
  } catch (error) {
    failures.push(`${skill.name}: ${error.message}`);
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Repository guidance OK: ${markdown.length} Markdown files, ${skills.length} project skills.`);
  console.log('Checks cover relative file links and skill structure; content review remains separate.');
}
