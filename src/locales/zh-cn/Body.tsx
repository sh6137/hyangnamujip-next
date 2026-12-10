// Converted from the approved static landing page (hyangnamujip-zhcn/index.html).
// Markup and class names are kept 1:1 so the existing CSS renders identically.

// React does not render the `muted` attribute on the server, which breaks
// autoplay on iOS. The hero video is injected as raw HTML to keep it.
const HERO_VIDEO = "<video class=\"hn-hero__video\" autoplay muted loop playsinline preload=\"metadata\" poster=\"/assets/hero_poster_v3.jpg\" aria-hidden=\"true\"><source src=\"/assets/hero_sm_v4.mp4\" type=\"video/mp4\" media=\"(max-width: 767px)\"><source src=\"/assets/hero_v4.mp4\" type=\"video/mp4\"></video>";

export default function Body() {
  return (
<><header className="hn-header">
 <div className="lp-container hn-header__in">
  <a className="hn-brand" href="#top"><img src="/assets/logo_v4.svg" alt="香木家烤肠（향나무집）" width="223" height="58" /></a>
  <nav className="hn-nav" aria-label="主选单">
   <a href="#room">包间</a><a href="#guide">部位介绍</a><a href="#menu">菜单</a><a href="#location">交通方式</a><a href="#faq">常见问题</a>
  </nav>
  <nav className="hn-lang" aria-label="语言">
   <a href="/" hrefLang="ko"><span className="flag"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="3" fill="#fff" stroke="#e3e2e2" strokeWidth={0.75} /><circle cx="15" cy="10" r="4" fill="#cd2e3a" /><path d="M15 10A2 2 0 0 0 15 14 4 4 0 0 0 15 6 2 2 0 0 1 15 10Z" fill="#0047a0" /><circle cx="15" cy="8" r="2" fill="#cd2e3a" /><circle cx="15" cy="12" r="2" fill="#0047a0" /><g fill="#000"><g transform="translate(7.18 4.79) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g><g transform="translate(22.82 15.21) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(22.82 4.79) rotate(56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(7.18 15.21) rotate(56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g></g></svg></span><span className="t">KO</span></a>
   <a href="/en" hrefLang="en"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" /><g fill="#b22234"><rect y="0" width="20" height="2" /><rect y="4" width="20" height="2" /><rect y="8" width="20" height="2" /><rect y="12" width="20" height="2" /></g><rect width="9" height="8" fill="#3c3b6e" /></svg></span><span className="t">EN</span></a>
   <a href="/ja" hrefLang="ja"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" stroke="#e3e2e2" strokeWidth={0.5} /><circle cx="10" cy="7" r="3.1" fill="#bc002d" /></svg></span><span className="t">日本语</span></a>
   <a href="/zh-tw" hrefLang="zh-Hant"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fe0000" /><rect width="10.5" height="7" fill="#000095" /><circle cx="5.25" cy="3.5" r="2.1" fill="#fff" /><circle cx="5.25" cy="3.5" r="1.25" fill="#000095" /></svg></span><span className="t">繁体</span></a>
   <a href="/zh-cn" hrefLang="zh-Hans" aria-current="page"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#de2910" /><path d="M4.6 2.7l.74 2.26H7.7L5.8 6.36l.72 2.26L4.6 7.2 2.68 8.62l.72-2.26L1.5 4.96h2.36z" fill="#ffde00" /></svg></span><span className="t">简体</span></a>
  </nav>
 </div>
</header>

<main id="top">

<section className="tpl tpl-hero-visual hn-hero">
 <div className="lp-container">
  <div className="tpl-hero-visual__head">
   <p className="t-label hn-eyebrow">SINCE 1982</p>
   <h1 className="t-h2">香木家烤肠<br />釜山广安里旁的韩式烤牛肠老店，<br />店员全程代烤</h1>
   <p className="t-title tpl-hero-visual__sub"><span lang="ko">향나무집</span> &middot; <span className="hn-nowrap">地铁2号线 南川站步行5分钟</span> &middot; <span className="hn-nowrap">广安里海水浴场步行10分钟</span></p>
  </div>
 </div>
 <div className="tpl-hero-visual__media hero-media" dangerouslySetInnerHTML={{ __html: HERO_VIDEO }} />
</section>

<section className="tpl tpl-list-defs hn-subtle" id="about"><div className="lp-container"><div className="tpl-list-defs__grid">
 <div className="tpl-list-defs__head"><h2 className="t-h3">香木家烤肠是位于釜山南川洞的韩式烤牛肠（양곱창）专门店</h2><p className="t-body-sm c-secondary tpl-list-defs__body">牛肚、牛大肠、牛小肠以炭火烧烤，由店员在桌边全程代烤。烤完后，还能用牛肚炒饭、大酱汤或牛肠火锅收尾。</p></div>
 <div className="tpl-list-defs__cols">
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>1982年创立</strong><p className="t-body-sm c-secondary">在南川洞经营超过40年。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>蓝丝带（Blue Ribbon）入选</strong><p className="t-body-sm c-secondary">2018年起入选韩国餐厅指南。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>店员全程代烤</strong><p className="t-body-sm c-secondary">从头到尾都由店员帮你烤。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>中文菜单・会说中文的店员</strong><p className="t-body-sm c-secondary">点餐、问问题都可以用中文。</p></div>
 </div>
</div></div></section>

<section className="tpl tpl-list-thumbs" id="room"><div className="lp-container">
 <h2 className="t-h3">有包间，带长辈、小孩也舒适</h2>
 <p className="t-body-lg c-secondary hn-room__lead">全为桌椅座位，不用盘腿坐。依人数提供包间，适合家庭旅行、旅行团、公司团建。</p>
 <div className="tpl-list-thumbs__grid">
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_5_v2.jpg" alt="5人包间 · 家人・小团体" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>5人包间</strong><span className="t-caption c-tertiary">家人・小团体</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_12_v2.jpg" alt="12人包间 · 朋友聚餐・旅行团" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>12人包间</strong><span className="t-caption c-tertiary">朋友聚餐・旅行团</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_large_v2.jpg" alt="20人以上包间 · 公司团建・大型旅行团" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>20人以上包间</strong><span className="t-caption c-tertiary">公司团建・大型旅行团</span></div></article>
 </div>
 <div className="hn-note">
  <p className="t-body"><strong>带小孩</strong>有儿童椅。</p>
  <p className="t-body"><strong>行李</strong>婴儿车、行李箱都可以寄放。</p>
  <p className="t-body"><strong>预订</strong>包间和团体建议事先透过电话或 NAVER 预约。</p>
 </div>
</div></section>

<section className="tpl tpl-sum-split hn-subtle" id="guide">
 <div className="lp-container">
  <div className="tpl-sum-split__grid">
   <div className="tpl-sum-split__text">
    <div className="tpl-sum-split__head"><span className="lp-badge lp-badge--lg">部位介绍</span><h2 className="t-h2">양곱창（韩式烤牛肠）是什么？</h2></div>
    <div className="tpl-sum-split__acc">
     <p className="t-body-lg c-secondary hn-answer">양곱창是用炭火烧烤牛的胃（양，牛肚）与小肠（곱창）等内脏的韩式烤牛肠，也是釜山的代表美食之一。第一次吃也不用担心，店员会帮你烤到刚刚好。</p>
     <table className="hn-cuts">
      <caption>韩式烤牛肠部位对照</caption>
      <thead><tr><th scope="col">中文名称</th><th scope="col">韩文（发音）</th><th scope="col">特色</th></tr></thead>
      <tbody>
       <tr><th scope="row">特级牛肚</th><td><span lang="ko">특양</span> teukyang</td><td>牛肚最厚实的部位，最受欢迎</td></tr>
       <tr><th scope="row">牛肚</th><td><span lang="ko">양</span> yang</td><td>口感脆嫩有嚼劲</td></tr>
       <tr><th scope="row">牛大肠</th><td><span lang="ko">대창</span> daechang</td><td>香气浓郁的部位</td></tr>
       <tr><th scope="row">牛小肠</th><td><span lang="ko">곱창</span> gopchang</td><td>越嚼越香，内里浓郁、带一点微苦</td></tr>
      </tbody>
     </table>
    </div>
   </div>
   <div className="tpl-sum-split__media"><div className="lp-img lp-img--xl" dangerouslySetInnerHTML={{ __html: "<video src=\"/assets/grill_v1.mp4\" poster=\"/assets/grill_poster_v1.jpg\" autoplay muted loop playsinline preload=\"metadata\" aria-label=\"店员在桌边用炭火代烤\"></video>" }} /></div>
  </div>
 </div>
</section>

<section className="tpl tpl-feat" id="menu"><div className="lp-container">
 <div className="tpl-feat-rows__grid">
  <div><div className="tpl-feat-head"><span className="lp-badge">菜单</span><h2 className="t-h2">炭火韩式烤牛肠</h2></div><p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>每份180g，由店员帮你烤。4种都是牛肉。</p></div>
  <div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">特级牛肚 <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">특양</span><br /><span className="hn-price">29,000韩元</span></h3><p className="t-body-lg c-secondary">牛肚最厚实的部位，最受欢迎。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_teukyang_v2.jpg" alt="炭火上烤制的特级牛肚" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛肚 <span className="hn-ko" lang="ko">양</span><br /><span className="hn-price">25,000韩元</span></h3><p className="t-body-lg c-secondary">口感脆嫩有嚼劲。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_yang_v3.jpg" alt="炭火上烤制的牛肚" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛大肠 <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">대창</span><br /><span className="hn-price">25,000韩元</span></h3><p className="t-body-lg c-secondary">香气浓郁的部位。配上蒜味酱里的洋葱，吃到最后都不腻。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_daechang.jpg" alt="炭火上烤制的牛大肠" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛小肠 <span className="hn-ko" lang="ko">곱창</span><br /><span className="hn-price">25,000韩元</span></h3><p className="t-body-lg c-secondary">越嚼越香，内里浓郁、带一点微苦。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_gopchang_v5.jpg" alt="炭火上烤制的牛小肠" width="1200" height="800" loading="lazy" /></div></div>
   <div className="hn-combo"><h3 className="t-title hn-combo__title">烤肉拼盘</h3><div className="lp-list">
    <div className="lp-row"><div><div className="t-title">牛肚 + 牛大肠拼盘</div><div className="lp-row__meta">每份180g &middot; 牛肚和牛大肠的拼盘</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000韩元</div></div></div>
    <div className="lp-row"><div><div className="t-title">牛肚 + 牛大肠 + 牛小肠拼盘</div><div className="lp-row__meta">每份180g &middot; 牛肚、牛大肠和牛小肠的拼盘</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000韩元</div></div></div>
   </div></div>
  </div>
 </div>

 <div className="hn-note">
  <p className="t-body"><strong>点餐方式</strong>烧烤合计3份起即可点餐。但如果只点特级牛肚，2份起即可点餐。<br />一个人来的话，2份起就可以点。</p>
  <p className="t-body"><strong>两个人</strong>最常点「特级牛肚2份+牛大肠1份」，再用牛肚炒饭收尾。</p>
  <p className="t-body"><strong>辣度</strong>点餐时告诉我们，就能帮你调整。</p>
  <p className="t-body"><strong>口味清淡</strong>特级牛肚也可选择盐烤（不加酱料）。</p>
  <p className="t-body"><strong>不吃牛肉</strong>烧烤、炒饭、火锅都是牛肉。韩式大酱汤和米饭不含牛肉，可以一起用餐。</p>
 </div>

 <div className="hn-menu-extra">
  <h3 className="t-h2">主食</h3>
  <div className="lp-list" style={{ marginTop: "var(--space-6)" }}>
   <div className="lp-row"><div><div className="t-title">米饭 + 韩式大酱汤</div><div className="lp-row__meta">每人 &middot; 不含牛肉</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>3,000韩元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_stew_v3.jpg" alt="米饭 + 韩式大酱汤" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">牛肚炒饭 + 韩式大酱汤</div><div className="lp-row__meta">每人 &middot; 牛肚炒饭至少2份起点。把牛肚切碎做成的炒饭，微辣。可以用海苔包着吃，也可以去辣。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>6,000韩元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_friedrice_v2.jpg" alt="牛肚炒饭 + 韩式大酱汤" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">牛肠火锅（곱창전골）</div><div className="lp-row__meta">中 2〜3人 &middot; 大 4人以上 &middot; 辣酱可以另外放，自己调整辣度。米饭和加面可另外点。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>中 30,000韩元 &middot; 大 43,000韩元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_hotpot_v3.jpg" alt="牛肠火锅（곱창전골）" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">米饭</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>1,000韩元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_rice_v4.jpg" alt="米饭(杂粮饭)" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">加面（乌冬面或方便面）</div><div className="lp-row__meta">仅提供面条，请加入火锅中食用。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>2,000韩元</div></div></div>
  </div>
  <div className="hn-note hn-note--on-subtle hn-note--tight"><p className="t-body"><strong>午餐</strong>午餐可以单点火锅，晚餐请先点烧烤，再加点火锅当作主食。</p></div>
 </div>
 <div className="hn-sides">
  <h3 className="t-h2">小菜・酱料</h3>
  <p className="t-body-lg c-secondary hn-sides__lead">小菜免费，吃完可以再加。全部在店里手作，会依季节食材变化。随餐附上的配菜，可能会因您点的餐点而有所不同。</p>
  <div className="hn-sides__group"><h4 className="hn-sides__label">酱料</h4><div className="hn-sauce"><div className="lp-img hn-sauce__img hn-photo"><img src="/assets/sauces.jpg" alt="红辣椒酱与加了洋葱和辣椒的蒜味酱" width="1200" height="900" loading="lazy" /></div><ul className="hn-sauce__list"><li className="hn-sauce__item"><span className="hn-sides__name">红辣椒酱 <span className="hn-ko" lang="ko">빨간 고추장 소스</span></span><span className="hn-sides__desc">店家特制的韩式辣椒酱。不会辣，小朋友也能吃。</span></li><li className="hn-sauce__item"><span className="hn-sides__name">蒜味酱 <span className="hn-ko" lang="ko">마늘 소스</span></span><span className="hn-sides__desc">加入切碎洋葱和辣椒的蒜味酱。觉得烤肠有点腻的时候，一起吃刚刚好。</span></li></ul></div></div>
  <div className="hn-sides__group"><h4 className="hn-sides__label">小菜</h4><ul className="hn-sides__list"><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_yeolmu.jpg" alt="嫩萝卜水泡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">嫩萝卜水泡菜 <span className="hn-ko" lang="ko">열무 동치미</span></span><span className="hn-sides__desc">爽脆的嫩萝卜配上酸甜冰凉的汤汁，是夏天最开胃的水泡菜。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_dongchimi.jpg" alt="白萝卜水泡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">白萝卜水泡菜 <span className="hn-ko" lang="ko">무 동치미</span></span><span className="hn-sides__desc">切片白萝卜泡在清爽冰凉的汤汁里，冬天才有的清爽滋味。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_lettuce_v3.jpg" alt="凉拌生菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">凉拌生菜 <span className="hn-ko" lang="ko">상추 겉절이</span></span><span className="hn-sides__desc">新鲜生菜轻轻拌上鲜味酱料，口感爽脆清新。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_gungchae_v4.jpg" alt="凉拌贡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">凉拌贡菜 <span className="hn-ko" lang="ko">궁채</span></span><span className="hn-sides__desc">用莴苣茎做成的贡菜，口感脆脆的，味道清爽。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_salad_v2.jpg" alt="沙拉" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">沙拉 <span className="hn-ko" lang="ko">샐러드</span></span><span className="hn-sides__desc">新鲜蔬菜搭配清爽酱汁和花生粉。对花生过敏的话，点餐时告诉我们，就会帮你去掉。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_seaweed_v3.jpg" alt="调味海苔" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">调味海苔 <span className="hn-ko" lang="ko">조미김</span></span><span className="hn-sides__desc">带有香油香气、微咸酥脆的海苔。配米饭或包着牛肚炒饭都好吃。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_kkakdugi.jpg" alt="萝卜块泡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">萝卜块泡菜 <span className="hn-ko" lang="ko">깍두기</span></span><span className="hn-sides__desc">切成一口大小的萝卜拌上酱料，爽脆又清爽。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_oimuchim.jpg" alt="凉拌黄瓜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">凉拌黄瓜 <span className="hn-ko" lang="ko">오이무침</span></span><span className="hn-sides__desc">黄瓜拌上酸甜的酱料，清脆爽口。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_jinmichae_v5.jpg" alt="酱炒鱿鱼丝" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">酱炒鱿鱼丝 <span className="hn-ko" lang="ko">진미채</span></span><span className="hn-sides__desc">有嚼劲的鱿鱼丝拌上咸香酱油酱汁，越吃越香。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_myeolchi_v4.jpg" alt="酱炒小鱼干" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">酱炒小鱼干 <span className="hn-ko" lang="ko">멸치</span></span><span className="hn-sides__desc">香脆小鱼干加上酱油酱汁，咸香有层次。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_herringroe.jpg" alt="咸鲱鱼卵" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">咸鲱鱼卵 <span className="hn-ko" lang="ko">청어알 젓갈</span></span><span className="hn-sides__desc">一咬就啵啵爆开的鲱鱼卵，咸香鲜味十足。放在热米饭上，用海苔包着吃更好吃。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_egg.jpg" alt="韩式蒸蛋" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">韩式蒸蛋 <span className="hn-ko" lang="ko">계란찜</span></span><span className="hn-sides__desc">蒸得软嫩湿润，味道清淡香醇。带小朋友或不吃辣的客人，店家会提供。</span></div></li></ul></div>
  <div className="hn-note"><p className="t-body"><strong>过敏提醒</strong>沙拉有花生粉，咸鲱鱼卵是鱼卵。告诉我们就会帮你去掉。</p></div>
 </div>
</div></section>

<section className="tpl tpl-list-tags hn-subtle" id="clean"><div className="lp-container"><div className="tpl-list-tags__grid">
 <div className="tpl-list-tags__head">
  <h2 className="t-h3">不怕油烟、不沾味</h2>
  <p className="t-body-lg c-secondary hn-clean__lead">1982年开业至今，店内一直保持干净。<br />不用担心油烟和衣服沾味，可以安心享用。</p>
  <div className="lp-img hn-clean__media hn-photo"><img src="/assets/interior_hall.jpg" alt="干净的店内大厅与桌椅座位" width="1600" height="900" loading="lazy" /></div>
 </div>
 <div className="tpl-list-tags__rows">
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">代烤</span><div className="tpl-list-tags__body"><h3 className="t-title">店员全程代烤</h3><p className="t-body c-secondary">不用自己动手，也不怕被油喷到。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">围裙</span><div className="tpl-list-tags__body"><h3 className="t-title">提供围裙</h3><p className="t-body c-secondary">衣服不会沾到油。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">除味</span><div className="tpl-list-tags__body"><h3 className="t-title">除味喷雾</h3><p className="t-body c-secondary">吃完可以喷一下，去除衣服上的味道。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">餐后</span><div className="tpl-list-tags__body"><h3 className="t-title">漱口水</h3><p className="t-body c-secondary">吃完也能清爽出门。</p></div></div>
 </div>
</div></div></section>

<section className="hn-svc" id="evening" aria-labelledby="evening-title">
 <div className="lp-container hn-svc__head"><span className="t-body-lg hn-svc__eyebrow">周边景点</span><h2 className="t-h2" id="evening-title">吃完走到广安里看无人机表演</h2><p className="t-body-lg c-secondary">香木家烤肠周边的推荐景点。饭前饭后都可以散步过去。</p></div>
 <div className="hn-svc__stage">
  <div className="hn-svc__track" role="region" aria-label="周边景点" tabIndex={0}>
   <div className="hn-svc__slide" data-i="0"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EA%B4%91%EC%95%88%EB%A6%AC%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5" target="_blank" rel="noopener" data-spot="drone_show"><div className="lp-img hn-photo"><img src="/assets/spot_drone_v6.jpg" alt="广安里M无人机灯光秀" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">广安里M无人机灯光秀</h3><span className="hn-spot__map">Google 地图<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">每周六晚上，数百架无人机点亮广安大桥上空。从本店步行约10分钟，就能在广安里海边观赏。</p></div></a></div>
   <div className="hn-svc__slide" data-i="1"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%95%B4%EC%9A%B4%EB%8C%80%20%EB%B8%94%EB%A3%A8%EB%9D%BC%EC%9D%B8%ED%8C%8C%ED%81%AC%20%EB%AF%B8%ED%8F%AC%EC%A0%95%EA%B1%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="blue_line_park"><div className="lp-img hn-photo"><img src="/assets/spot_blueline.jpg" alt="海云台蓝线公园" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">海云台蓝线公园</h3><span className="hn-spot__map">Google 地图<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">搭乘缤纷的天空胶囊列车或海岸列车，沿着海云台到松亭的海岸线欣赏大海。</p></div></a></div>
   <div className="hn-svc__slide" data-i="2"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%99%A9%EB%A0%B9%EC%82%B0%20%EC%A0%84%EB%A7%9D%EC%89%BC%ED%84%B0" target="_blank" rel="noopener" data-spot="hwangnyeongsan"><div className="lp-img hn-photo"><img src="/assets/spot_hwangnyeong_v3.jpg" alt="荒岭山夜景" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">荒岭山夜景</h3><span className="hn-spot__map">Google 地图<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">从观景台眺望夕阳与釜山的城市灯火。从本店打车很快就能到达。</p></div></a></div>
   <div className="hn-svc__slide" data-i="3"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%88%98%EC%98%81%EB%A7%8C%EC%9A%94%ED%8A%B8%EA%B2%BD%EA%B8%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="yacht"><div className="lp-img hn-photo"><img src="/assets/spot_yacht.jpg" alt="广安里游艇之旅" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">广安里游艇之旅</h3><span className="hn-spot__map">Google 地图<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">搭乘游艇从海上欣赏广安大桥与釜山风景，黄昏与夜间航班特别受欢迎。</p></div></a></div>
   <div className="hn-svc__slide" data-i="4"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%8A%A4%ED%8C%8C%EB%9E%9C%EB%93%9C%20%EC%84%BC%ED%85%80%EC%8B%9C%ED%8B%B0" target="_blank" rel="noopener" data-spot="spa_land"><div className="lp-img hn-photo"><img src="/assets/spot_spaland_v2.jpg" alt="Centum City SPA LAND" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Centum City SPA LAND</h3><span className="hn-spot__map">Google 地图<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">位于新世界百货Centum City内的大型汗蒸幕，有温泉浴池与各式主题桑拿房，体验韩式放松。</p></div></a></div>
  </div>
 </div>
 <div className="lp-container"><div className="hn-note hn-svc__note">
  <p className="t-body"><strong>10月〜2月</strong>无人机表演 19:00・21:00，建议17:00左右来吃晚餐。</p>
  <p className="t-body"><strong>3月〜9月</strong>无人机表演 20:00・22:00，建议18:00左右来吃晚餐。</p>
  <p className="t-body-sm c-tertiary">表演时间可能因天气或活动调整，出发前请确认官方公告。</p>
 </div></div>
</section>

<section className="hn-sec hn-subtle" id="location"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>交通方式</h2>
 <p className="t-body-lg c-secondary hn-loc__lead">广安里海水浴场步行10分钟。从西面、海云台搭地铁2号线不用转车。</p>
 <div className="hn-loc">
  <div className="lp-img lp-img--3x2 hn-photo hn-map"><img src="/assets/map_zhcn_v2.svg" alt="南川站1号出口到香木家烤肠的地图（步行5分钟）" width="850" height="567" loading="lazy" /></div>
  <div className="hn-loc__card">
   <dl>
    <div><dt className="t-caption c-tertiary">地址</dt><dd className="t-body-lg" style={{ fontWeight: "700" }}>釜山广域市 水营区 南川洞路9号街 27</dd></div>
    <div><dt className="t-caption c-tertiary">搭出租车时，请把这个地址给司机看</dt><dd className="t-body hn-copy"><span lang="ko" id="hn-addr">부산 수영구 남천동로9번길 27</span><button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" id="hn-copy-btn">复制</button></dd></div>
    <div><dt className="t-caption c-tertiary">从广安里</dt><dd className="t-body">广安里海水浴场右侧尽头步行约10分钟</dd></div>
    <div><dt className="t-caption c-tertiary">地铁</dt><dd className="t-body">2号线 南川站1号出口，步行5分钟</dd></div>
    <div><dt className="t-caption c-tertiary">从釜山站</dt><dd className="t-body">在西面转乘2号线</dd></div>
   </dl>
   <div className="hn-loc__btns">
    <a className="lp-btn hn-mapbtn" href="https://naver.me/xpr1zBIL"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/naver.png" alt="" width="22" height="22" /></span>在 NAVER 地图查看</a>
   </div>
  </div>
 </div>
</div></section>

<section className="hn-sec" id="faq"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>常见问题</h2>
 <div className="lp-acc hn-faq">
  <div className="lp-acc__item is-open"><button className="lp-acc__head" aria-expanded="true">一个人可以去吗？</button><div className="lp-acc__panel t-body-sm">可以。一个人来的话，烧烤2份起就可以点。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">有中文菜单吗？有会说中文的店员吗？</button><div className="lp-acc__panel t-body-sm">有中文菜单，也有会说中文的店员。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">可以刷卡吗？</button><div className="lp-acc__panel t-body-sm">可以，也接受海外发行的信用卡（包括中国发行的卡）。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">不吃牛肉的人可以吃什么？</button><div className="lp-acc__panel t-body-sm">韩式大酱汤和米饭不含牛肉。烧烤、牛肚炒饭和牛肠火锅都是牛肉。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">带小孩或长辈方便吗？</button><div className="lp-acc__panel t-body-sm">有儿童椅，婴儿车和行李箱可以寄放。全为桌椅座位，也有5人、12人、20人以上的包间。不吃辣的小朋友可以吃韩式蒸蛋。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">衣服会沾到味道吗？</button><div className="lp-acc__panel t-body-sm">店里有提供围裙和除味喷雾。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">需要预订吗？</button><div className="lp-acc__panel t-body-sm">平日几乎不用排队，周末可能要等。14〜15点、17〜18点比较空。包间和团体建议事先透过电话或 NAVER 预约。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">营业时间和休息日？</button><div className="lp-acc__panel t-body-sm">12:00〜22:00（最后点单21:00），没有休息时间。每月第2、第4个周日，以及春节、中秋节当天和1月1日休息。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">可以打包吗？</button><div className="lp-acc__panel t-body-sm">在店内用餐的客人，可以打包牛肚炒饭和牛肠火锅。不提供外卖。</div></div>
 </div>
</div></section>

</main>

<footer className="lp-footer hn-subtle"><div className="lp-container">
 <div className="hn-info">
  <div><p className="lp-footer__title">营业时间</p><p className="t-body-sm c-secondary">每天 12:00〜22:00（最后点单 21:00）<br />没有休息时间</p></div>
  <div><p className="lp-footer__title">休息日</p><p className="t-body-sm c-secondary">每月第2、第4个周日<br />春节、中秋节当天、1月1日</p></div>
  <div><p className="lp-footer__title">联络方式</p><p className="t-body-sm c-secondary">+82-51-622-6727<br />釜山广域市 水营区 南川洞路9号街 27</p></div>
 </div>
 <div className="lp-footer__legal">香木家烤肠(<span lang="ko">향나무집</span>)&middot; 负责人 <span lang="ko">남운희</span> &middot; 营业执照号码 617-08-48147<br />Copyright ⓒ 2026 香木家烤肠 All Rights Reserved.</div>
</div></footer>

<div className="hn-floating">
 <div className="lp-cta-bar" data-theme="dark">
  <a className="lp-btn lp-btn--primary" href="tel:+82516226727" style={{ background: "#D01103", color: "#fff" }}>拨打电话 +82-51-622-6727</a>
 </div>
</div></>
  );
}
