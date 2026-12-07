-- Development-only examples from seed.sql. Match their original content.
begin;

with fixtures(user_name, body, scary_score, visited_at, slug) as (values
  ('匿名', '夜に通ったとき、後ろから足音のような音が聞こえた気がしました。気のせいかもしれませんが、独特の雰囲気でした。', 4, '2024年秋', 'kyu-tsukikage-tunnel'),
  ('通りすがり', '写真を撮ったら、端の方に白い影のようなものが写っていました。真偽はわかりませんが、印象に残る場所でした。', 3, '2024年夏', 'kyu-tsukikage-tunnel'),
  ('匿名', '霧が濃い日に行きました。視界が悪いせいか、何かがいるような気配を感じました。あくまで個人の感想です。', 3, '2025年春', 'kirigaoka-tenboudai'),
  ('地元民', '地元では昔から少し怖い場所として知られているようです。真偽は不明ですが、雰囲気はあります。', 2, null, 'kuromori-bashi'),
  ('匿名', '外から見るだけでも独特の雰囲気がありました。立入禁止なので絶対に入らないようにしてください。', 4, '2024年冬', 'kyu-aoba-hotel-ato'),
  ('匿名', '深夜に通りかかると、街灯の少なさもあって少し怖く感じました。あくまで個人の感想です。', 2, '2025年春', 'shirakawa-park-kitaguchi')
)
update public.reviews set status = 'hidden'
where status = 'published' and exists (
  select 1 from fixtures f join public.spots s on s.slug = f.slug
  where s.id = reviews.spot_id and f.user_name = reviews.user_name
    and f.body = reviews.body and f.scary_score = reviews.scary_score
    and f.visited_at is not distinct from reviews.visited_at
);

with fixtures(name, slug, description) as (values
  ('旧月影トンネル', 'kyu-tsukikage-tunnel', '地元で古くから語り継がれる、夜になると雰囲気が変わるという噂のトンネルです。真偽は不明ですが、足音を聞いたという投稿があります。'),
  ('霧ヶ丘展望台', 'kirigaoka-tenboudai', '霧が出やすい高台にある展望台。夜になると霧で視界が悪く、独特の雰囲気を感じるという体験談が寄せられています。'),
  ('黒森橋', 'kuromori-bashi', '森の中を抜ける小さな橋。地元では昔から少し怖い場所として知られているようです。投稿は体験談・伝承の共有を目的としています。'),
  ('旧青葉ホテル跡', 'kyu-aoba-hotel-ato', 'かつて存在したと噂されるホテルの跡地。現在は立入禁止区域に隣接しており、外部からの観察のみが想定されます。侵入は推奨しません。'),
  ('白河公園北口', 'shirakawa-park-kitaguchi', '夜間に独特の静けさを感じるという都市伝説的な噂が地元で語られている公園の一角。真偽不明の体験談が共有されています。'),
  ('旧灯野駅跡', 'kyu-tomono-eki-ato', 'かつて存在したとされる駅の跡地周辺。鉄道ファンの間で都市伝説として語られることがあるエリアです。'),
  ('影沼ダム周辺', 'kagenuma-dam', '湖面に映る影が独特だという地元の噂があります。立入禁止区域には絶対に近づかないでください。')
)
update public.spots set status = 'hidden'
where status in ('pending_review', 'published') and exists (
  select 1 from fixtures f where f.slug = spots.slug and f.name = spots.name
    and f.description = spots.description
);

commit;
