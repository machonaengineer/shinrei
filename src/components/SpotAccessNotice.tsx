import React from 'react';

export function SpotAccessNotice({ slug }: { slug: string }) {
  if (slug !== '尾瀬沼-w4j1a84z') return null;

  return (
    <aside aria-labelledby="road-notice" className="surface-card p-4 space-y-2">
      <h2 id="road-notice" className="font-semibold text-ink">群馬県側からのアクセス：大清水への冬期道路規制</h2>
      <p className="text-ink-dim">
        群馬県が発表した国道401号の冬期閉鎖区間は、片品村の戸倉交差点から大清水までの8.4kmです。
        規制予定期間は2026年11月5日10時から2027年4月16日10時までです。
      </p>
      <p className="text-sm text-ink-dim">
        発表確認日 <time dateTime="2026-12-05">2026年12月5日</time>。
        出発前には県の道路規制一覧で解除・延長の状況をご確認ください。
      </p>
      <ul className="space-y-2 text-sm text-accent underline">
        <li><a href="https://www.pref.gunma.jp/site/houdou/779146.html">群馬県の冬期閉鎖区間・予定期間</a></li>
        <li><a href="https://www.kendobousai-gunma.jp/kisei/RegulationList.htm">群馬県の道路規制一覧</a></li>
      </ul>
    </aside>
  );
}
