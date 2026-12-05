import React from 'react';

export function SpotAccessNotice({ slug }: { slug: string }) {
  if (slug === '屯田西公園-v4cl5kan') {
    return (
      <aside aria-labelledby="tonden-facilities" className="surface-card p-4 space-y-2">
        <h2 id="tonden-facilities" className="font-semibold text-ink">屯田西公園の施設利用案内</h2>
        <p className="text-ink-dim">
          2026年11月3日で、園内の有料施設、無料パークゴルフ場、管理事務所の今季の営業は終了しました。
          管理者が終了を発表したのはこれらの施設です。
        </p>
        <p className="text-sm text-ink-dim">
          <a className="text-accent underline" href="https://www.shinomiya-zoen.co.jp/midorimirai/news/news-detail.php?id=252">公園管理者の施設別案内</a>
          （<time dateTime="2026-12-06">2026年12月6日確認</time>）
        </p>
      </aside>
    );
  }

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
