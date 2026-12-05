import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { SpotAccessNotice } from '../src/components/SpotAccessNotice';

test('大清水の規制区間、予定期間、出典と確認日が読める', () => {
  const html = renderToStaticMarkup(SpotAccessNotice({ slug: '尾瀬沼-w4j1a84z' }));
  for (const value of ['戸倉交差点から大清水', '2026年11月5日10時', '2027年4月16日10時', '2026-12-05', 'www.pref.gunma.jp/site/houdou/779146.html', 'RegulationList.htm']) {
    assert.ok(html.includes(value), value);
  }
});

test('名称が似ている別地点には規制を表示しない', () => {
  assert.equal(SpotAccessNotice({ slug: '尾瀬沼-別地点' }), null);
});

test('屯田西公園だけに管理者発表の対象施設・日付・出典を表示する', () => {
  const html = renderToStaticMarkup(SpotAccessNotice({ slug: '屯田西公園-v4cl5kan' }));
  for (const value of ['2026年11月3日', '有料施設', '無料パークゴルフ場', '管理事務所', '2026-12-06', 'news-detail.php?id=252']) {
    assert.ok(html.includes(value), value);
  }
  assert.ok(!html.includes('大清水'));
  assert.equal(SpotAccessNotice({ slug: '屯田西公園-別地点' }), null);
});
