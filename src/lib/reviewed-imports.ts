// Only replace the two original, unedited import records checked against public pages.
const parks = {
  '川内公園-zif4c2ue': {
    name: '川内公園', region: '愛媛県',
    source: '東温市の公園案内', url: 'https://www.city.toon.ehime.jp/soshiki/13/1880.html',
  },
  '屯田西公園-v4cl5kan': {
    name: '屯田西公園', region: '北海道',
    source: '指定管理者の施設営業案内', url: 'https://www.shinomiya-zoen.co.jp/midorimirai/news/news-detail.php?id=252',
  },
} as const;

export function reviewedImport(slug: string, description: string | null) {
  if (!Object.prototype.hasOwnProperty.call(parks, slug)) return null;
  const park = parks[slug as keyof typeof parks];
  const original = [
    `${park.name}は、${park.region}周辺で心霊に関する噂・怪談・都市伝説として紹介されることがあるスポットです。`,
    '本ページは、Web上で確認できる掲載候補情報をもとに作成した初期データです。事件・事故・死亡事実などを断定するものではなく、内容の真偽を保証するものでもありません。',
    '訪問や探索を推奨するものではありません。私有地、立入禁止区域、危険区域への侵入、近隣住民への迷惑行為、無断撮影は行わないでください。',
  ].join('\n\n');
  return description === original ? park : null;
}

export const importNote = '初期登録時の掲載候補です。地域の伝承を裏付ける出典は確認できていません。';
