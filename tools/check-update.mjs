import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const base = 'https://shuklabusiness005-ship-it.github.io/homepokercoach-public/updates/';
const numeric = (value, pattern) => typeof value === 'string' && pattern.test(value);

export function checkUpdate({ version, minNative, url, checksum }, readArchive) {
  if (!numeric(version, /^\d+\.\d+\.\d+$/)) throw Error('Invalid web version');
  if (!numeric(minNative, /^\d+\.\d+(?:\.\d+)?$/)) throw Error('Invalid minNative');
  const file = version + '.zip';
  if (url !== base + file) throw Error('Download URL does not match release');
  const digest = createHash('sha256').update(readArchive(file)).digest('hex');
  if (digest !== checksum) throw Error('Checksum mismatch for ' + file);
  return file;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = name => readFileSync(new URL('../updates/' + name, import.meta.url));
  const file = checkUpdate(JSON.parse(read('latest.json')), read);
  console.log('Verified ' + file);
}
