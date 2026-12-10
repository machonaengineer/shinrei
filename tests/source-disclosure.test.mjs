import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

for (const path of ['src/app/about/page.tsx', 'src/app/editorial-policy/page.tsx', 'src/content/articles.ts']) {
  test(path + ' は初期データの出典と公開可能な施設情報を区別する', () => {
    const source = readFileSync(new URL('../' + path, import.meta.url), 'utf8');
    assert.match(source, /初期登録データの出典は内部管理/);
    assert.match(source, /施設の公式情報は、怪談・口コミとは区別してページ内に掲載/);
    assert.doesNotMatch(source, /出典URLは[^。<]*公開画面には表示し/);
  });
}
