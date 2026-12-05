import assert from 'node:assert/strict';
import test from 'node:test';
import { buildMetadata } from '../src/lib/seo';

test('ページタイトルを確定させ、親テンプレートによるサイト名の二重付与を防ぐ', () => {
  const meta = buildMetadata({ title: '地図で探す' });
  const title = '地図で探す｜心霊マップ';
  assert.deepEqual(meta.title, { absolute: title });
  assert.equal(meta.openGraph?.title, title);
  assert.equal(meta.twitter?.title, title);
});
