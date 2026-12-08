import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { reviewedImport } from '../src/lib/reviewed-imports';

for (const [slug, part] of [['川内公園-zif4c2ue', '11'], ['屯田西公園-v4cl5kan', '5']]) {
  test(slug + ' の初期本文だけに施設の出典を表示する', () => {
    const sql = readFileSync('supabase/imported_part' + part + '.sql', 'utf8');
    const original = sql.match(new RegExp("'" + slug + "', '([^']+)'"))?.[1];
    assert.ok(original);
    assert.ok(reviewedImport(slug, original)?.url.startsWith('https://'));
    assert.equal(reviewedImport(slug, original + '追記'), null);
    assert.equal(reviewedImport('other', original), null);
    assert.equal(reviewedImport(slug, null), null);
  });
}
