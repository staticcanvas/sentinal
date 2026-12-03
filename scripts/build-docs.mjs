import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const output = resolve(flag('--output') || 'public');
const baseURL =
  flag('--base-url') || process.env.HUGO_BASEURL || 'https://staticcanvas.github.io/sentinal/';
const run = (command, values) => execFileSync(command, values, { stdio: 'inherit' });

if (!args.includes('--skip-library')) {
  const npm = process.env.npm_execpath;
  run(npm ? process.execPath : 'npm', [...(npm ? [npm] : []), 'run', 'build']);
}

mkdirSync('docs/data', { recursive: true });
const markdown = readFileSync('CHANGELOG.md', 'utf8').replace(/^# Changelog\s*/, '');
writeFileSync('docs/data/changelog.json', JSON.stringify({ markdown }));
run('hugo', [
  '--source',
  'docs',
  '--destination',
  output,
  '--baseURL',
  baseURL,
  '--minify',
  '--cleanDestinationDir',
]);
cpSync('dist/sentinal/dist', join(output, 'assets/library'), { recursive: true });
cpSync('dist/sentinal/src/plugins', join(output, 'assets/plugins'), {
  recursive: true,
  filter: (source) => !source.endsWith('.d.ts'),
});
run(process.execPath, ['node_modules/pagefind/lib/runner/bin.cjs', '--site', output]);
