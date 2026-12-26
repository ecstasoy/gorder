import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { buildPackage } from './export.mjs';

// A sorted JSON file map needs no archive extractor or path handling on import.
export function packageShowcase(version, release = false) {
  if (!version) throw Error('Pass VERSION=x.y.z or VERSION=x.y.z-local.1');
  const files = buildPackage(version);
  const manifest = JSON.parse(files.get('manifest.json'));
  if (!manifest.source.revision || (release && (version.includes('-') || manifest.source.modified))) {
    throw Error('A release requires a stable version and clean Git checkout');
  }
  delete manifest.preview;
  files.set('manifest.json', JSON.stringify(manifest, null, 2) + '\n');
  const paths = ['manifest.json', ...Object.keys(manifest.sha256)].sort();
  const bytes = Buffer.from(JSON.stringify(Object.fromEntries(paths.map(path =>
    [path, Buffer.from(files.get(path)).toString('base64')]))));
  return { bytes, manifest, sha256: createHash('sha256').update(bytes).digest('hex') };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const version = process.argv[2];
  const { bytes, manifest, sha256 } = packageShowcase(version, process.argv.includes('--release'));
  const name = 'showcase-v' + version + '.json';
  const dir = new URL('../../dist/', import.meta.url);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL(name, dir), bytes);
  writeFileSync(new URL(name + '.sha256', dir), sha256 + '  ' + name + '\n');
  console.log(name, 'format', manifest.formatVersion, 'commit', manifest.source.revision, 'SHA-256', sha256);
}
