import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { parseJsrConfig } from './parse-jsr-config.mjs';

export const bundleNames = [
  'sentinal.js',
  'sentinal.min.js',
  'sentinal.esm.js',
  'sentinal.esm.min.js',
  'sentinal.cjs',
];
export const archiveNames = (version) => [`sentinal-${version}.zip`, `sentinal-${version}.tar.gz`];

const semver = '(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)';
const metadata = '(\\+[0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*)?';
const versionPattern = new RegExp(`^${semver}${metadata}$`);
const tagPattern = new RegExp(`^v?(${semver})(?:-release)?${metadata}$`);

export function validateTag(tag, version) {
  const match = tagPattern.exec(tag);
  if (!match || match[1] + (match[5] || '') !== version) {
    throw new Error(`Release tag ${tag} must match package version ${version}.`);
  }
}

export function validateRelease(packageRoot = 'dist/sentinal') {
  const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  const jsr = parseJsrConfig(readFileSync('jsr.jsonc', 'utf8'));
  const staged = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8'));
  const stagedJsr = readFileSync(join(packageRoot, 'jsr.jsonc'));
  const { name, version } = manifest;
  if (!versionPattern.test(version)) throw new Error(`Invalid release version: ${version}`);
  for (const [label, value] of Object.entries({
    lockfile: lock,
    'lockfile root': lock.packages[''],
    'JSR manifest': jsr,
    'staged package': staged,
  })) {
    if (value.name !== name || value.version !== version) {
      throw new Error(`${label} must match ${name}@${version}.`);
    }
  }
  if (!stagedJsr.equals(readFileSync('jsr.jsonc'))) {
    throw new Error('Staged JSR manifest must match jsr.jsonc.');
  }
  if (process.env.GITHUB_REF_TYPE === 'tag') validateTag(process.env.GITHUB_REF_NAME, version);

  const bundleRoot = join(packageRoot, 'dist');
  const expected = bundleNames.flatMap((file) => [file, `${file}.map`]).sort();
  if (readdirSync(bundleRoot).sort().join('\n') !== expected.join('\n')) {
    throw new Error('Expected exactly five distribution bundles and their source maps.');
  }
  for (const file of bundleNames) {
    const bundle = readFileSync(join(bundleRoot, file));
    if (
      !bundle.includes(`sentinal v${version}`) ||
      !bundle.includes(`sourceMappingURL=${file}.map`)
    ) {
      throw new Error(`${file} is missing its version banner or source map reference.`);
    }
    const map = JSON.parse(readFileSync(join(bundleRoot, `${file}.map`), 'utf8'));
    if (!map.mappings || !map.sourcesContent?.some(Boolean)) {
      throw new Error(`${file}.map is missing original source or mappings.`);
    }
    if (file.endsWith('.min.js') && gzipSync(bundle).length > 3 * 1024) {
      throw new Error(`${file} exceeds the 3 KiB gzip budget.`);
    }
  }

  for (const file of archiveNames(version)) {
    if (!statSync(join('dist/release-artifacts', file)).size) {
      throw new Error(`Release archive ${file} is empty.`);
    }
  }
  console.log(`Version, bundle budget, source maps and archives verified for ${name}@${version}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  validateRelease(process.argv[2]);
}
