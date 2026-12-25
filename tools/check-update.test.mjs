import test from 'node:test';
import assert from 'node:assert/strict';
import { checkUpdate } from './check-update.mjs';

const release = {
  version: '1.2.3', minNative: '1.0',
  url: 'https://shuklabusiness005-ship-it.github.io/homepokercoach-public/updates/1.2.3.zip',
  checksum: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
};
test('accepts matching bytes', () => {
  assert.equal(checkUpdate(release, () => 'abc'), '1.2.3.zip');
});
test('rejects changed bytes', () => {
  assert.throws(() => checkUpdate(release, () => 'abd'), /Checksum/);
});
for (const [field, value, error] of [
  ['version', '../1.2.3', /web version/],
  ['minNative', null, /minNative/],
  ['url', release.url.replace('1.2.3', '1.2.2'), /URL/]
]) {
  test('rejects invalid ' + field, () => {
    assert.throws(() => checkUpdate({ ...release, [field]: value }, () => 'abc'), error);
  });
}
