// Converted from the approved static landing page (hyangnamujip-ja/index.html).
// Markup and class names are kept 1:1 so the existing CSS renders identically.

// React does not render the `muted` attribute on the server, which breaks
// autoplay on iOS. The hero video is injected as raw HTML to keep it.
const HERO_VIDEO = "<video class=\"hn-hero__video\" autoplay muted loop playsinline preload=\"metadata\" poster=\"/assets/hero_poster_v3.jpg\" aria-hidden=\"true\"><source src=\"/assets/hero_sm_v4.mp4\" type=\"video/mp4\" media=\"(max-width: 767px)\"><source src=\"/assets/hero_v4.mp4\" type=\"video/mp4\"></video>";

export default function Body() {
  return (
<><header className="hn-header">
 <div className="lp-container hn-header__in">
  <a className="hn-brand" href="#top"><img src="/assets/logo_v4.svg" alt="ヒャンナムチプ(향나무집)" width="223" height="58" /></a>
  <nav className="hn-nav" aria-label="メインメニュー">
   <a href="#guide">はじめての方へ</a><a href="#menu">メニュー</a><a href="#clean">清潔へのこだわり</a><a href="#room">個室</a><a href="#location">アクセス</a><a href="#faq">よくある質問</a>
  </nav>
  <nav className="hn-lang" aria-label="言語">
   <a href="/" hrefLang="ko"><span className="flag"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="3" fill="#fff" stroke="#e3e2e2" strokeWidth={0.75} /><circle cx="15" cy="10" r="4" fill="#cd2e3a" /><path d="M15 10A2 2 0 0 0 15 14 4 4 0 0 0 15 6 2 2 0 0 1 15 10Z" fill="#0047a0" /><circle cx="15" cy="8" r="2" fill="#cd2e3a" /><circle cx="15" cy="12" r="2" fill="#0047a0" /><g fill="#000"><g transform="translate(7.18 4.79) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g><g transform="translate(22.82 15.21) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(22.82 4.79) rotate(56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(7.18 15.21) rotate(56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g></g></svg></span><span className="t">KO</span></a>
   <a href="/en" hrefLang="en"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" /><g fill="#b22234"><rect y="0" width="20" height="2" /><rect y="4" width="20" height="2" /><rect y="8" width="20" height="2" /><rect y="12" width="20" height="2" /></g><rect width="9" height="8" fill="#3c3b6e" /></svg></span><span className="t">EN</span></a>
   <a href="/ja" hrefLang="ja" aria-current="page"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" stroke="#e3e2e2" strokeWidth={0.5} /><circle cx="10" cy="7" r="3.1" fill="#bc002d" /></svg></span><span className="t">日本語</span></a>
   <a href="/zh-tw" hrefLang="zh-Hant"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fe0000" /><rect width="10.5" height="7" fill="#000095" /><circle cx="5.25" cy="3.5" r="2.1" fill="#fff" /><circle cx="5.25" cy="3.5" r="1.25" fill="#000095" /></svg></span><span className="t">繁體</span></a>
   <a href="/zh-cn" hrefLang="zh-Hans"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#de2910" /><path d="M4.6 2.7l.74 2.26H7.7L5.8 6.36l.72 2.26L4.6 7.2 2.68 8.62l.72-2.26L1.5 4.96h2.36z" fill="#ffde00" /></svg></span><span className="t">简体</span></a>
  </nav>
 </div>
</header>

<main id="top">

<section className="tpl tpl-hero-visual hn-hero">
 <div className="lp-container">
  <div className="tpl-hero-visual__head">
   <p className="t-label hn-eyebrow">SINCE 1982</p>
   <h1 className="t-h2">ヒャンナムチプ<br />釜山の牛ホルモン焼き、<br />スタッフが炭火で焼き上げます</h1>
   <p className="t-title tpl-hero-visual__sub"><span lang="ko">향나무집</span> &middot; <span className="hn-nowrap">地下鉄2号線 南川駅から徒歩5分</span> &middot; <span className="hn-nowrap">西面・海雲台から乗り換えなし</span></p>
  </div>
 </div>
 <div className="tpl-hero-visual__media hero-media" dangerouslySetInnerHTML={{ __html: HERO_VIDEO }} />
</section>

<section className="tpl tpl-list-defs hn-subtle" id="about"><div className="lp-container"><div className="tpl-list-defs__grid">
 <div className="tpl-list-defs__head"><h2 className="t-h3">ヒャンナムチプは、釜山・南川洞の牛ホルモン焼き(ヤンコプチャン)専門店です</h2><p className="t-body-sm c-secondary tpl-list-defs__body">4種類の牛ホルモンを炭火で焼き、スタッフがテーブルで焼き上げます。〆にはミノチャーハンや味噌チゲ、韓国風もつ鍋もどうぞ。</p></div>
 <div className="tpl-list-defs__cols">
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>1982年創業</strong><p className="t-body-sm c-secondary">40年以上、同じ南川洞で営業しています。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>ブルーリボン・サーベイ掲載(2018年〜)</strong><p className="t-body-sm c-secondary">韓国のレストランガイドに選ばれています。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>焼くのはスタッフにおまかせ</strong><p className="t-body-sm c-secondary">焼き加減はスタッフが見極めます。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>日本語メニューあり</strong><p className="t-body-sm c-secondary">英語・中国語のメニューもあります。</p></div>
 </div>
</div></div></section>

<section className="tpl tpl-sum-split" id="guide">
 <div className="lp-container">
  <div className="tpl-sum-split__grid">
   <div className="tpl-sum-split__text">
    <div className="tpl-sum-split__head"><span className="lp-badge lp-badge--lg">はじめての方へ</span><h2 className="t-h2">ヤンコプチャンとは?</h2></div>
    <div className="tpl-sum-split__acc">
     <p className="t-body-lg c-secondary hn-answer">ヤンコプチャンとは、牛の胃(ヤン)と小腸(コプチャン)などのホルモンを炭火で焼く、釜山の名物料理です。日本のホルモン焼きに近い料理です。</p>
     <table className="hn-cuts">
      <caption>部位をやさしく解説</caption>
      <thead><tr><th scope="col">日本での呼び名</th><th scope="col">韓国語</th><th scope="col">特徴</th></tr></thead>
      <tbody>
       <tr><th scope="row">特上ミノ</th><td>トゥギャン <span lang="ko">특양</span></td><td>第一胃のいちばん厚い部分。一番人気</td></tr>
       <tr><th scope="row">ミノ</th><td>ヤン <span lang="ko">양</span></td><td>シャキシャキとした歯ごたえ</td></tr>
       <tr><th scope="row">牛大腸<small>シマチョウ・テッチャン</small></th><td>テチャン <span lang="ko">대창</span></td><td>香ばしさが濃い部位</td></tr>
       <tr><th scope="row">牛小腸<small>コプチャン・マルチョウ</small></th><td>コプチャン <span lang="ko">곱창</span></td><td>噛むほどに旨みが広がる</td></tr>
      </tbody>
     </table>
    </div>
   </div>
   <div className="tpl-sum-split__media"><div className="lp-img lp-img--xl" dangerouslySetInnerHTML={{ __html: "<video src=\"/assets/grill_v1.mp4\" poster=\"/assets/grill_poster_v1.jpg\" autoplay muted loop playsinline preload=\"metadata\" aria-label=\"スタッフがテーブルで炭火焼きする様子\"></video>" }} /></div>
  </div>
 </div>
</section>

<section className="tpl tpl-feat hn-subtle" id="menu"><div className="lp-container">
 <div className="tpl-feat-rows__grid">
  <div><div className="tpl-feat-head"><span className="lp-badge">メニュー</span><h2 className="t-h2">ホルモン焼きメニュー</h2></div><p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>1人前180g。スタッフが焼き上げます。4種類すべて牛肉です。</p></div>
  <div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">特上ミノ <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">특양</span><br /><span className="hn-price">29,000ウォン</span></h3><p className="t-body-lg c-secondary">第一胃のいちばん厚い部分。一番人気。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_teukyang_v2.jpg" alt="炭火で焼く特上ミノ" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">ミノ <span className="hn-ko" lang="ko">양</span><br /><span className="hn-price">25,000ウォン</span></h3><p className="t-body-lg c-secondary">シャキシャキとした歯ごたえ。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_yang_v3.jpg" alt="炭火で焼くミノ" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛大腸(シマチョウ・テッチャン) <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">대창</span><br /><span className="hn-price">25,000ウォン</span></h3><p className="t-body-lg c-secondary">香ばしさが濃い部位。こってりしてきたら、にんにくだれの玉ねぎと一緒にどうぞ。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_daechang.jpg" alt="炭火で焼く牛大腸(シマチョウ・テッチャン)" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛小腸(コプチャン) <span className="hn-ko" lang="ko">곱창</span><br /><span className="hn-price">25,000ウォン</span></h3><p className="t-body-lg c-secondary">噛むほどに旨みが広がる。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_gopchang_v5.jpg" alt="炭火で焼く牛小腸(コプチャン)" width="1200" height="800" loading="lazy" /></div></div>
   <div className="hn-combo"><h3 className="t-title hn-combo__title">盛り合わせ</h3><div className="lp-list">
    <div className="lp-row"><div><div className="t-title">ミノ・テッチャン盛り合わせ</div><div className="lp-row__meta">1人前180g &middot; ミノと牛大腸の盛り合わせ</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000ウォン</div></div></div>
    <div className="lp-row"><div><div className="t-title">ミノ・テッチャン・コプチャン盛り合わせ</div><div className="lp-row__meta">1人前180g &middot; ミノ・牛大腸・牛小腸の盛り合わせ</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000ウォン</div></div></div>
   </div></div>
  </div>
 </div>

 <div className="hn-note hn-note--on-subtle">
  <p className="t-body"><strong>ご注文</strong>焼肉は合計3人前からご注文いただけます。ただし、特上ミノのみご注文の場合は、2人前からご注文いただけます。<br />おひとり様は2人前からご注文いただけます。</p>
  <p className="t-body"><strong>2人なら</strong>「特上ミノ2+牛大腸1」が定番です。</p>
  <p className="t-body"><strong>あっさり召し上がりたい方へ</strong>特上ミノは塩焼きでもご注文いただけます。</p>
 </div>

 <div className="hn-menu-extra">
  <h3 className="t-h2">お食事</h3>
  <div className="lp-list" style={{ marginTop: "var(--space-6)" }}>
   <div className="lp-row"><div><div className="t-title">ライス + 味噌チゲ</div><div className="lp-row__meta">1人分 &middot; 韓国式の味噌チゲ。牛肉は入っていません。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>3,000ウォン</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_stew_v3.jpg" alt="ライス + 味噌チゲ" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">ミノチャーハン + 味噌チゲ</div><div className="lp-row__meta">1人分 &middot; ミノチャーハンは2人前からご注文いただけます。細かく刻んだミノの焼きめしです。少しピリ辛で味付けは控えめなので、海苔で包んでどうぞ。辛いのが苦手な方は唐辛子抜きにできます。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>6,000ウォン</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_friedrice_v2.jpg" alt="ミノチャーハン + 味噌チゲ" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">韓国風もつ鍋</div><div className="lp-row__meta">中 2〜3名 &middot; 大 4名〜 &middot; ミノ・テッチャン・コプチャン入りの鍋。ライス・追加の麺は別途ご注文いただけます。辛いのが苦手な方は、たれを別にもらって好みの量を入れてください。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>中 30,000ウォン &middot; 大 43,000ウォン</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_hotpot_v3.jpg" alt="韓国風もつ鍋" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">ライス</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>1,000ウォン</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_rice_v4.jpg" alt="ご飯(雑穀ご飯)" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">追加麺(うどん・ラーメン)</div><div className="lp-row__meta">麺のみのご提供です。鍋に入れてお召し上がりください。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>2,000ウォン</div></div></div>
  </div>
  <div className="hn-note hn-note--on-subtle hn-note--tight"><p className="t-body"><strong>ランチ</strong>ランチはもつ鍋を単品でご注文いただけます。ディナーは焼肉のあとに、お食事としてご注文いただけます。</p></div>
 </div>

 <div className="hn-sides">
  <h3 className="t-h2">おかず・たれ</h3>
  <p className="t-body-lg c-secondary hn-sides__lead">無料・おかわり自由。店で手作りしているので、季節によって内容が変わります。ご注文のメニューによって、お出しするおかずが異なる場合があります。</p>
  <div className="hn-sides__group"><h4 className="hn-sides__label">たれ</h4><div className="hn-sauce"><div className="lp-img hn-sauce__img hn-photo"><img src="/assets/sauces.jpg" alt="コチュジャンだれと、玉ねぎ・唐辛子入りのにんにくだれ" width="1200" height="900" loading="lazy" /></div><ul className="hn-sauce__list"><li className="hn-sauce__item"><span className="hn-sides__name">コチュジャンだれ <span className="hn-ko" lang="ko">빨간 고추장 소스</span></span><span className="hn-sides__desc">店で作る特製コチュジャンだれ。お子さまでも食べられるくらい辛くありません。</span></li><li className="hn-sauce__item"><span className="hn-sides__name">にんにくだれ <span className="hn-ko" lang="ko">마늘 소스</span></span><span className="hn-sides__desc">刻んだ玉ねぎと唐辛子入りのにんにくだれ。焼肉がこってりしてきたら一緒にどうぞ。</span></li></ul></div></div>
  <div className="hn-sides__group"><h4 className="hn-sides__label">おかず</h4><ul className="hn-sides__list"><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_yeolmu.jpg" alt="ヨルムトンチミ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">ヨルムトンチミ <span className="hn-ko" lang="ko">열무 동치미</span></span><span className="hn-sides__desc">シャキシャキの若大根に、甘酸っぱく冷たいスープ。暑い夏に食欲をそそる水キムチです。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_dongchimi.jpg" alt="トンチミ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">トンチミ <span className="hn-ko" lang="ko">무 동치미</span></span><span className="hn-sides__desc">薄切りの大根を冷たくすっきりしたスープに漬けた、冬ならではのさっぱりした水キムチです。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_lettuce_v3.jpg" alt="サンチュのコッチョリ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">サンチュのコッチョリ <span className="hn-ko" lang="ko">상추 겉절이</span></span><span className="hn-sides__desc">新鮮なサンチュを旨みのある薬味で軽く和えた、シャキッと爽やかな一品。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_gungchae_v4.jpg" alt="クンチェ(茎レタスの和え物)" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">クンチェ <span className="hn-ko" lang="ko">궁채</span></span><span className="hn-sides__desc">茎レタスから作る、コリコリとした食感とすっきりした味のおかず。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_salad_v2.jpg" alt="サラダ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">サラダ <span className="hn-ko" lang="ko">샐러드</span></span><span className="hn-sides__desc">新鮮な野菜に爽やかなドレッシングとピーナッツパウダー。ピーナッツアレルギーの方はご注文時にお知らせください。抜いてお出しします。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_seaweed_v3.jpg" alt="味付け海苔" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">味付け海苔 <span className="hn-ko" lang="ko">조미김</span></span><span className="hn-sides__desc">ごま油の香りと塩気がきいたパリパリの海苔。ご飯やミノチャーハンを包んでどうぞ。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_kkakdugi.jpg" alt="カクテキ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">カクテキ <span className="hn-ko" lang="ko">깍두기</span></span><span className="hn-sides__desc">食べやすく切った大根を薬味で和えた、シャキシャキでさっぱりしたキムチ。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_oimuchim.jpg" alt="オイムチム" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">オイムチム <span className="hn-ko" lang="ko">오이무침</span></span><span className="hn-sides__desc">きゅうりを甘酸っぱいたれで和えた、シャキッと爽やかな一品。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_jinmichae_v5.jpg" alt="チンミチェ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">チンミチェ <span className="hn-ko" lang="ko">진미채</span></span><span className="hn-sides__desc">もちもちのさきイカを醤油だれで和えた、旨みたっぷりのおかず。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_myeolchi_v4.jpg" alt="ミョルチ" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">ミョルチ <span className="hn-ko" lang="ko">멸치</span></span><span className="hn-sides__desc">香ばしい小魚を醤油だれで和えた、塩気と旨みのあるおかず。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_herringroe.jpg" alt="ニシンの卵の塩辛" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">ニシンの卵の塩辛 <span className="hn-ko" lang="ko">청어알 젓갈</span></span><span className="hn-sides__desc">プチプチはじける食感と、塩気のある旨み。温かいご飯にのせて、海苔で包んで食べるとさらにおいしいです。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_egg.jpg" alt="ケランチム" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">ケランチム <span className="hn-ko" lang="ko">계란찜</span></span><span className="hn-sides__desc">ふわっとしっとり蒸した、やさしい味の韓国風茶碗蒸し。お子さま連れや辛いものが苦手な方にお出しします。</span></div></li></ul></div>
  <div className="hn-note hn-note--on-subtle"><p className="t-body"><strong>アレルギー</strong>サラダにピーナッツ、塩辛に魚卵が入っています。お申し付けいただければ外します。</p></div>
 </div>
</div></section>

<section className="tpl tpl-list-tags" id="clean"><div className="lp-container"><div className="tpl-list-tags__grid">
 <div className="tpl-list-tags__head">
  <h2 className="t-h3">長く続く店だからこそ、いつも清潔に</h2>
  <p className="t-body-lg c-secondary hn-clean__lead">1982年から続く店ですが、店内はいつも清潔に保っています。<br />においや服の汚れを気にせず、食事を楽しんでいただけるよう準備しています。</p>
  <div className="lp-img hn-clean__media hn-photo"><img src="/assets/interior_hall.jpg" alt="清潔な店内のホールとテーブル席" width="1600" height="900" loading="lazy" /></div>
 </div>
 <div className="tpl-list-tags__rows">
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">焼き</span><div className="tpl-list-tags__body"><h3 className="t-title">焼くのはスタッフ</h3><p className="t-body c-secondary">油はねや焼き加減を気にする必要はありません。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">エプロン</span><div className="tpl-list-tags__body"><h3 className="t-title">エプロンをご用意</h3><p className="t-body c-secondary">服を汚さずに楽しめます。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">におい</span><div className="tpl-list-tags__body"><h3 className="t-title">消臭スプレー</h3><p className="t-body c-secondary">食後に服のにおいをケア。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">食後</span><div className="tpl-list-tags__body"><h3 className="t-title">マウスウォッシュ</h3><p className="t-body c-secondary">食後もすっきり。</p></div></div>
 </div>
</div></div></section>

<section className="tpl tpl-list-thumbs hn-subtle" id="room"><div className="lp-container">
 <h2 className="t-h3">個室・お席について</h2>
 <p className="t-body-lg c-secondary hn-room__lead">全席テーブル席(座敷なし)。人数に合わせた個室があります。ご家族、グループ旅行、会社の旅行にも。</p>
 <div className="tpl-list-thumbs__grid">
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_5_v2.jpg" alt="5名様の個室 · ご家族・少人数に" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>5名様の個室</strong><span className="t-caption c-tertiary">ご家族・少人数に</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_12_v2.jpg" alt="12名様の個室 · グループ旅行に" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>12名様の個室</strong><span className="t-caption c-tertiary">グループ旅行に</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_large_v2.jpg" alt="20名様以上の個室 · 会社の旅行・団体に" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>20名様以上の個室</strong><span className="t-caption c-tertiary">会社の旅行・団体に</span></div></article>
 </div>
 <div className="hn-note hn-note--on-subtle">
  <p className="t-body"><strong>お子さま連れ</strong>子ども用椅子あり。</p>
  <p className="t-body"><strong>お荷物</strong>ベビーカー・スーツケースもお預かりします。</p>
 </div>
</div></section>

<section className="hn-svc" id="evening" aria-labelledby="evening-title">
 <div className="lp-container hn-svc__head"><span className="t-body-lg hn-svc__eyebrow">周辺スポット</span><h2 className="t-h2" id="evening-title">広安里・海雲台周辺のおすすめスポット</h2><p className="t-body-lg c-secondary">食事の前後に、近くを歩いてみてください。</p></div>
 <div className="hn-svc__stage">
  <div className="hn-svc__track" role="region" aria-label="周辺スポット" tabIndex={0}>
   <div className="hn-svc__slide" data-i="0"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EA%B4%91%EC%95%88%EB%A6%AC%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5" target="_blank" rel="noopener" data-spot="drone_show"><div className="lp-img hn-photo"><img src="/assets/spot_drone_v6.jpg" alt="広安里Mドローンライトショー" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">広安里Mドローンライトショー</h3><span className="hn-spot__map">Googleマップ<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">毎週土曜の夜、広安大橋の上空を数百台のドローンが彩ります。店から歩いて約10分の広安里ビーチで観覧できます。</p></div></a></div>
   <div className="hn-svc__slide" data-i="1"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%95%B4%EC%9A%B4%EB%8C%80%20%EB%B8%94%EB%A3%A8%EB%9D%BC%EC%9D%B8%ED%8C%8C%ED%81%AC%20%EB%AF%B8%ED%8F%AC%EC%A0%95%EA%B1%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="blue_line_park"><div className="lp-img hn-photo"><img src="/assets/spot_blueline.jpg" alt="海雲台ブルーラインパーク" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">海雲台ブルーラインパーク</h3><span className="hn-spot__map">Googleマップ<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">カラフルなスカイカプセルや海辺列車に乗って、海雲台から松亭までの海岸線を眺められます。</p></div></a></div>
   <div className="hn-svc__slide" data-i="2"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%99%A9%EB%A0%B9%EC%82%B0%20%EC%A0%84%EB%A7%9D%EC%89%BC%ED%84%B0" target="_blank" rel="noopener" data-spot="hwangnyeongsan"><div className="lp-img hn-photo"><img src="/assets/spot_hwangnyeong_v3.jpg" alt="荒嶺山(ファンリョンサン)の夜景" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">荒嶺山(ファンリョンサン)の夜景</h3><span className="hn-spot__map">Googleマップ<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">展望台から、夕焼けと釜山の街の灯りを一望できます。店からタクシーですぐです。</p></div></a></div>
   <div className="hn-svc__slide" data-i="3"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%88%98%EC%98%81%EB%A7%8C%EC%9A%94%ED%8A%B8%EA%B2%BD%EA%B8%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="yacht"><div className="lp-img hn-photo"><img src="/assets/spot_yacht.jpg" alt="広安里ヨットツアー" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">広安里ヨットツアー</h3><span className="hn-spot__map">Googleマップ<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">ヨットに乗って、広安大橋を海から眺めるクルーズ。夕暮れや夜の便が特に人気です。</p></div></a></div>
   <div className="hn-svc__slide" data-i="4"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%8A%A4%ED%8C%8C%EB%9E%9C%EB%93%9C%20%EC%84%BC%ED%85%80%EC%8B%9C%ED%8B%B0" target="_blank" rel="noopener" data-spot="spa_land"><div className="lp-img hn-photo"><img src="/assets/spot_spaland_v2.jpg" alt="スパランド センタムシティ" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">スパランド センタムシティ</h3><span className="hn-spot__map">Googleマップ<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">新世界センタムシティ内の大型チムジルバン。温泉やさまざまなテーマのサウナで、韓国式にリラックスできます。</p></div></a></div>
  </div>
 </div>
 <div className="lp-container"><div className="hn-note hn-svc__note">
  <p className="t-body"><strong>10月〜2月</strong>ドローンショーは19時・21時。夕食は17時ごろがおすすめです。</p>
  <p className="t-body"><strong>3月〜9月</strong>ドローンショーは20時・22時。夕食は18時ごろがおすすめです。</p>
  <p className="t-body-sm c-tertiary">開催時間は天候やイベントにより変わることがあります。お出かけ前に公式スケジュールをご確認ください。</p>
 </div></div>
</section>

<section className="hn-sec hn-subtle" id="location"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>アクセス</h2>
 <p className="t-body-lg c-secondary hn-loc__lead">西面・海雲台から地下鉄2号線で一本</p>
 <div className="hn-loc">
  <div className="lp-img lp-img--3x2 hn-photo hn-map"><img src="/assets/map_ja_v3.svg" alt="南川駅1番出口からヒャンナムチプまでの地図（徒歩5分）" width="850" height="567" loading="lazy" /></div>
  <div className="hn-loc__card">
   <dl>
    <div><dt className="t-caption c-tertiary">住所</dt><dd className="t-body-lg" style={{ fontWeight: "700" }}>釜山広域市 水営区 南川洞路9番ギル 27</dd></div>
    <div><dt className="t-caption c-tertiary">タクシーの方は、この住所を運転手に見せてください</dt><dd className="t-body hn-copy"><span lang="ko" id="hn-addr">부산 수영구 남천동로9번길 27</span><button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" id="hn-copy-btn">コピー</button></dd></div>
    <div><dt className="t-caption c-tertiary">地下鉄</dt><dd className="t-body">南川(ナムチョン)駅 1番出口から徒歩5分</dd></div>
    <div><dt className="t-caption c-tertiary">釜山駅から</dt><dd className="t-body">西面で2号線に乗り換え</dd></div>
    <div><dt className="t-caption c-tertiary">広安里から</dt><dd className="t-body">広安里(クァンアンリ)の夜景やドローンショーの前後にも。ビーチの右端から徒歩10分。</dd></div>
   </dl>
   <div className="hn-loc__btns">
    <a className="lp-btn hn-mapbtn" href="https://naver.me/xpr1zBIL"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/naver.png" alt="" width="22" height="22" /></span>NAVER マップで見る</a>
    
    <a className="lp-btn hn-mapbtn" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/google.png" alt="" width="22" height="22" /></span>Google マップで見る</a>
   </div>
  </div>
 </div>
</div></section>

<section className="hn-sec" id="faq"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>よくある質問</h2>
 <div className="lp-acc hn-faq">
  <div className="lp-acc__item is-open"><button className="lp-acc__head" aria-expanded="true">一人でも入れますか?</button><div className="lp-acc__panel t-body-sm">はい。おひとり様は焼肉2人前からご注文いただけます。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">日本語メニューはありますか?</button><div className="lp-acc__panel t-body-sm">はい、あります。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">日本のクレジットカードは使えますか?</button><div className="lp-acc__panel t-body-sm">はい、使えます。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">服ににおいはつきますか?</button><div className="lp-acc__panel t-body-sm">エプロンと消臭スプレーをご用意しています。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">予約は必要ですか?</button><div className="lp-acc__panel t-body-sm">平日はほとんど待ちません。14〜15時、17〜18時が比較的空いています。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">辛いものが苦手でも大丈夫?</button><div className="lp-acc__panel t-body-sm">特上ミノの塩焼きや、やさしい味のケランチム(韓国風茶碗蒸し)があります。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">営業時間・定休日は?</button><div className="lp-acc__panel t-body-sm">12:00〜22:00(L.O. 21:00)、休憩なし。第2・第4日曜、旧正月・秋夕・1月1日休み。</div></div>
 </div>
</div></section>

</main>

<footer className="lp-footer hn-subtle"><div className="lp-container">
 <div className="hn-info">
  <div><p className="lp-footer__title">営業時間</p><p className="t-body-sm c-secondary">毎日 12:00〜22:00(L.O. 21:00)<br />休憩なし</p></div>
  <div><p className="lp-footer__title">定休日</p><p className="t-body-sm c-secondary">第2・第4日曜<br />旧正月・秋夕・1月1日</p></div>
  <div><p className="lp-footer__title">お問い合わせ</p><p className="t-body-sm c-secondary">+82-51-622-6727<br />釜山広域市 水営区 南川洞路9番ギル 27</p></div>
 </div>
 <div className="lp-footer__legal">ヒャンナムチプ(<span lang="ko">향나무집</span>)&middot; 代表者:ナム・ウンヒ(<span lang="ko">남운희</span>)&middot; 事業者登録番号 617-08-48147<br />Copyright ⓒ 2026 ヒャンナムチプ All Rights Reserved.</div>
</div></footer>

<div className="hn-floating">
 <div className="lp-cta-bar" data-theme="dark">
  <a className="lp-btn lp-btn--secondary" href="tel:+82516226727">電話する</a>
  
  <a className="lp-btn lp-btn--primary" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57" style={{ background: "#D01103", color: "#fff" }}>Googleで予約</a>
 </div>
</div></>
  );
}
