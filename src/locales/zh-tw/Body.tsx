// Converted from the approved static landing page (hyangnamujip-zhtw/index.html).
// Markup and class names are kept 1:1 so the existing CSS renders identically.

// React does not render the `muted` attribute on the server, which breaks
// autoplay on iOS. The hero video is injected as raw HTML to keep it.
const HERO_VIDEO = "<video class=\"hn-hero__video\" autoplay muted loop playsinline preload=\"metadata\" poster=\"/assets/hero_poster_v3.jpg\" aria-hidden=\"true\"><source src=\"/assets/hero_sm_v4.mp4\" type=\"video/mp4\" media=\"(max-width: 767px)\"><source src=\"/assets/hero_v4.mp4\" type=\"video/mp4\"></video>";

export default function Body() {
  return (
<><header className="hn-header">
 <div className="lp-container hn-header__in">
  <a className="hn-brand" href="#top"><img src="/assets/logo_v4.svg" alt="香木家烤腸（향나무집）" width="223" height="58" /></a>
  <nav className="hn-nav" aria-label="主選單">
   <a href="#room">包廂</a><a href="#guide">部位介紹</a><a href="#menu">菜單</a><a href="#location">交通方式</a><a href="#faq">常見問題</a>
  </nav>
  <nav className="hn-lang" aria-label="語言">
   <a href="/" hrefLang="ko"><span className="flag"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="3" fill="#fff" stroke="#e3e2e2" strokeWidth={0.75} /><circle cx="15" cy="10" r="4" fill="#cd2e3a" /><path d="M15 10A2 2 0 0 0 15 14 4 4 0 0 0 15 6 2 2 0 0 1 15 10Z" fill="#0047a0" /><circle cx="15" cy="8" r="2" fill="#cd2e3a" /><circle cx="15" cy="12" r="2" fill="#0047a0" /><g fill="#000"><g transform="translate(7.18 4.79) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g><g transform="translate(22.82 15.21) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(22.82 4.79) rotate(56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(7.18 15.21) rotate(56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g></g></svg></span><span className="t">KO</span></a>
   <a href="/en" hrefLang="en"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" /><g fill="#b22234"><rect y="0" width="20" height="2" /><rect y="4" width="20" height="2" /><rect y="8" width="20" height="2" /><rect y="12" width="20" height="2" /></g><rect width="9" height="8" fill="#3c3b6e" /></svg></span><span className="t">EN</span></a>
   <a href="/ja" hrefLang="ja"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" stroke="#e3e2e2" strokeWidth={0.5} /><circle cx="10" cy="7" r="3.1" fill="#bc002d" /></svg></span><span className="t">日本語</span></a>
   <a href="/zh-tw" hrefLang="zh-Hant" aria-current="page"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fe0000" /><rect width="10.5" height="7" fill="#000095" /><circle cx="5.25" cy="3.5" r="2.1" fill="#fff" /><circle cx="5.25" cy="3.5" r="1.25" fill="#000095" /></svg></span><span className="t">繁體</span></a>
   <a href="/zh-cn" hrefLang="zh-Hans"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#de2910" /><path d="M4.6 2.7l.74 2.26H7.7L5.8 6.36l.72 2.26L4.6 7.2 2.68 8.62l.72-2.26L1.5 4.96h2.36z" fill="#ffde00" /></svg></span><span className="t">简体</span></a>
  </nav>
 </div>
</header>

<main id="top">

<section className="tpl tpl-hero-visual hn-hero">
 <div className="lp-container">
  <div className="tpl-hero-visual__head">
   <p className="t-label hn-eyebrow">SINCE 1982</p>
   <h1 className="t-h2">香木家烤腸<br />廣安里旁的釜山烤腸老店，<br />店員全程代烤</h1>
   <p className="t-title tpl-hero-visual__sub"><span lang="ko">향나무집</span> &middot; <span className="hn-nowrap">地鐵2號線 南川站步行5分鐘</span> &middot; <span className="hn-nowrap">廣安里海水浴場步行10分鐘</span></p>
  </div>
 </div>
 <div className="tpl-hero-visual__media hero-media" dangerouslySetInnerHTML={{ __html: HERO_VIDEO }} />
</section>

<section className="tpl tpl-list-defs hn-subtle" id="about"><div className="lp-container"><div className="tpl-list-defs__grid">
 <div className="tpl-list-defs__head"><h2 className="t-h3">香木家烤腸是位於釜山南川洞的韓式烤牛腸（양곱창）專門店</h2><p className="t-body-sm c-secondary tpl-list-defs__body">牛肚、牛大腸、牛小腸以炭火燒烤，由店員在桌邊全程代烤。烤完後，還能用牛肚炒飯、大醬湯或烤腸火鍋收尾。</p></div>
 <div className="tpl-list-defs__cols">
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>1982年創立</strong><p className="t-body-sm c-secondary">在南川洞經營超過40年。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>藍絲帶（Blue Ribbon）入選</strong><p className="t-body-sm c-secondary">2018年起入選韓國餐廳指南。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>店員全程代烤</strong><p className="t-body-sm c-secondary">從頭到尾都由店員幫你烤。</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>中文菜單・會說中文的店員</strong><p className="t-body-sm c-secondary">點餐、問問題都可以用中文。</p></div>
 </div>
</div></div></section>

<section className="tpl tpl-list-thumbs" id="room"><div className="lp-container">
 <h2 className="t-h3">有包廂，帶長輩、小孩也舒適</h2>
 <p className="t-body-lg c-secondary hn-room__lead">全為桌椅座位，不用盤腿坐。依人數提供包廂，適合家族旅行、朋友聚餐、公司旅遊。</p>
 <div className="tpl-list-thumbs__grid">
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_5_v2.jpg" alt="5人包廂 · 家人・小團體" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>5人包廂</strong><span className="t-caption c-tertiary">家人・小團體</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_12_v2.jpg" alt="12人包廂 · 朋友聚餐・團體旅遊" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>12人包廂</strong><span className="t-caption c-tertiary">朋友聚餐・團體旅遊</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_large_v2.jpg" alt="20人以上包廂 · 公司旅遊・大型團體" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>20人以上包廂</strong><span className="t-caption c-tertiary">公司旅遊・大型團體</span></div></article>
 </div>
 <div className="hn-note">
  <p className="t-body"><strong>帶小孩</strong>有兒童椅。</p>
  <p className="t-body"><strong>行李</strong>嬰兒車、行李箱都可以寄放。</p>
  <p className="t-body"><strong>訂位</strong>包廂和團體建議事先透過電話或 NAVER 預約。</p>
 </div>
</div></section>

<section className="tpl tpl-sum-split hn-subtle" id="guide">
 <div className="lp-container">
  <div className="tpl-sum-split__grid">
   <div className="tpl-sum-split__text">
    <div className="tpl-sum-split__head"><span className="lp-badge lp-badge--lg">部位介紹</span><h2 className="t-h2">양곱창（韓式烤腸）是什麼？</h2></div>
    <div className="tpl-sum-split__acc">
     <p className="t-body-lg c-secondary hn-answer">양곱창是用炭火燒烤牛的胃（양，牛肚）與小腸（곱창）等內臟的韓式烤腸，也是釜山的代表美食之一。在台灣吃過韓式烤腸的人，也可以來釜山吃吃看在地的原味。</p>
     <table className="hn-cuts">
      <caption>韓式烤腸部位對照</caption>
      <thead><tr><th scope="col">中文名稱</th><th scope="col">韓文（發音）</th><th scope="col">特色</th></tr></thead>
      <tbody>
       <tr><th scope="row">特級牛肚</th><td><span lang="ko">특양</span> teukyang</td><td>牛肚最厚實的部位，最受歡迎</td></tr>
       <tr><th scope="row">牛肚</th><td><span lang="ko">양</span> yang</td><td>口感脆嫩有嚼勁</td></tr>
       <tr><th scope="row">牛大腸</th><td><span lang="ko">대창</span> daechang</td><td>香氣濃郁的部位</td></tr>
       <tr><th scope="row">牛小腸</th><td><span lang="ko">곱창</span> gopchang</td><td>越嚼越香，內裡濃郁、帶一點微苦</td></tr>
      </tbody>
     </table>
    </div>
   </div>
   <div className="tpl-sum-split__media"><div className="lp-img lp-img--xl" dangerouslySetInnerHTML={{ __html: "<video src=\"/assets/grill_v1.mp4\" poster=\"/assets/grill_poster_v1.jpg\" autoplay muted loop playsinline preload=\"metadata\" aria-label=\"店員在桌邊用炭火代烤\"></video>" }} /></div>
  </div>
 </div>
</section>

<section className="tpl tpl-feat" id="menu"><div className="lp-container">
 <div className="tpl-feat-rows__grid">
  <div><div className="tpl-feat-head"><span className="lp-badge">菜單</span><h2 className="t-h2">炭火韓式烤腸</h2></div><p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>每份180g，由店員幫你烤。4種都是牛肉。</p></div>
  <div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">特級牛肚 <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">특양</span><br /><span className="hn-price">29,000韓元</span></h3><p className="t-body-lg c-secondary">牛肚最厚實的部位，最受歡迎。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_teukyang_v2.jpg" alt="炭火上烤製的特級牛肚" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛肚 <span className="hn-ko" lang="ko">양</span><br /><span className="hn-price">25,000韓元</span></h3><p className="t-body-lg c-secondary">口感脆嫩有嚼勁。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_yang_v3.jpg" alt="炭火上烤製的牛肚" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛大腸 <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">대창</span><br /><span className="hn-price">25,000韓元</span></h3><p className="t-body-lg c-secondary">香氣濃郁的部位。配上蒜味醬裡的洋蔥，吃到最後都不膩。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_daechang.jpg" alt="炭火上烤製的牛大腸" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">牛小腸 <span className="hn-ko" lang="ko">곱창</span><br /><span className="hn-price">25,000韓元</span></h3><p className="t-body-lg c-secondary">越嚼越香，內裡濃郁、帶一點微苦。</p></div><div className="lp-img hn-photo"><img src="/assets/menu_gopchang_v5.jpg" alt="炭火上烤製的牛小腸" width="1200" height="800" loading="lazy" /></div></div>
   <div className="hn-combo"><h3 className="t-title hn-combo__title">烤肉拼盤</h3><div className="lp-list">
    <div className="lp-row"><div><div className="t-title">牛肚 + 牛大腸拼盤</div><div className="lp-row__meta">每份180g &middot; 牛肚和牛大腸的拼盤</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000韓元</div></div></div>
    <div className="lp-row"><div><div className="t-title">牛肚 + 牛大腸 + 牛小腸拼盤</div><div className="lp-row__meta">每份180g &middot; 牛肚、牛大腸和牛小腸的拼盤</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000韓元</div></div></div>
   </div></div>
  </div>
 </div>

 <div className="hn-note">
  <p className="t-body"><strong>點餐方式</strong>燒烤合計3份起即可點餐。但如果只點特級牛肚，2份起即可點餐。<br />一個人來的話，2份起就可以點。</p>
  <p className="t-body"><strong>兩個人</strong>最常點「特級牛肚2份+牛大腸1份」，再用牛肚炒飯收尾。</p>
  <p className="t-body"><strong>辣度</strong>點餐時告訴我們，就能幫你調整。</p>
  <p className="t-body"><strong>口味清淡</strong>特級牛肚也可選擇鹽烤（不加醬料）。</p>
  <p className="t-body"><strong>不吃牛肉</strong>燒烤、炒飯、火鍋都是牛肉。韓式大醬湯和米飯不含牛肉，可以一起用餐。</p>
 </div>

 <div className="hn-menu-extra">
  <h3 className="t-h2">收尾餐點</h3>
  <div className="lp-list" style={{ marginTop: "var(--space-6)" }}>
   <div className="lp-row"><div><div className="t-title">米飯 + 韓式大醬湯</div><div className="lp-row__meta">每人 &middot; 不含牛肉</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>3,000韓元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_stew_v3.jpg" alt="米飯 + 韓式大醬湯" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">牛肚炒飯 + 韓式大醬湯</div><div className="lp-row__meta">每人 &middot; 牛肚炒飯至少2份起點。把牛肚切碎做成的炒飯，微辣。可以用海苔包著吃，也可以去辣。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>6,000韓元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_friedrice_v2.jpg" alt="牛肚炒飯 + 韓式大醬湯" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">烤腸火鍋（곱창전골）</div><div className="lp-row__meta">中 2〜3人 &middot; 大 4人以上 &middot; 辣醬可以另外放，自己調整辣度。米飯和加麵可另外點。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>中 30,000韓元 &middot; 大 43,000韓元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_hotpot_v3.jpg" alt="烤腸火鍋（곱창전골）" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">米飯</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>1,000韓元</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_rice_v4.jpg" alt="米飯(雜糧飯)" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">加麵（烏冬麵或方便麵）</div><div className="lp-row__meta">僅提供麵條，請加入火鍋中食用。</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>2,000韓元</div></div></div>
  </div>
  <div className="hn-note hn-note--on-subtle hn-note--tight"><p className="t-body"><strong>午餐</strong>午餐可以單點火鍋，晚餐請先點燒烤，再加點火鍋當作主食。</p></div>
 </div>
 <div className="hn-sides">
  <h3 className="t-h2">小菜・醬料</h3>
  <p className="t-body-lg c-secondary hn-sides__lead">小菜免費，吃完可以再加。全部在店裡手作，會依季節食材變化。隨餐附上的配菜，可能會因您點的餐點而有所不同。</p>
  <div className="hn-sides__group"><h4 className="hn-sides__label">醬料</h4><div className="hn-sauce"><div className="lp-img hn-sauce__img hn-photo"><img src="/assets/sauces.jpg" alt="紅辣椒醬與加了洋蔥和辣椒的蒜味醬" width="1200" height="900" loading="lazy" /></div><ul className="hn-sauce__list"><li className="hn-sauce__item"><span className="hn-sides__name">紅辣椒醬 <span className="hn-ko" lang="ko">빨간 고추장 소스</span></span><span className="hn-sides__desc">店家特製的韓式辣椒醬。不會辣，小朋友也能吃。</span></li><li className="hn-sauce__item"><span className="hn-sides__name">蒜味醬 <span className="hn-ko" lang="ko">마늘 소스</span></span><span className="hn-sides__desc">加入切碎洋蔥和辣椒的蒜味醬。覺得烤腸有點膩的時候，一起吃剛剛好。</span></li></ul></div></div>
  <div className="hn-sides__group"><h4 className="hn-sides__label">小菜</h4><ul className="hn-sides__list"><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_yeolmu.jpg" alt="嫩蘿蔔水泡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">嫩蘿蔔水泡菜 <span className="hn-ko" lang="ko">열무 동치미</span></span><span className="hn-sides__desc">爽脆的嫩蘿蔔配上酸甜冰涼的湯汁，是夏天最開胃的水泡菜。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_dongchimi.jpg" alt="白蘿蔔水泡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">白蘿蔔水泡菜 <span className="hn-ko" lang="ko">무 동치미</span></span><span className="hn-sides__desc">切片白蘿蔔泡在清爽冰涼的湯汁裡，冬天才有的清爽滋味。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_lettuce_v3.jpg" alt="涼拌生菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">涼拌生菜 <span className="hn-ko" lang="ko">상추 겉절이</span></span><span className="hn-sides__desc">新鮮生菜輕輕拌上鮮味醬料，口感爽脆清新。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_gungchae_v4.jpg" alt="涼拌貢菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">涼拌貢菜 <span className="hn-ko" lang="ko">궁채</span></span><span className="hn-sides__desc">用萵苣莖做成的貢菜，口感脆脆的，味道清爽。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_salad_v2.jpg" alt="沙拉" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">沙拉 <span className="hn-ko" lang="ko">샐러드</span></span><span className="hn-sides__desc">新鮮蔬菜搭配清爽醬汁和花生粉。對花生過敏的話，點餐時告訴我們，就會幫你去掉。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_seaweed_v3.jpg" alt="調味海苔" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">調味海苔 <span className="hn-ko" lang="ko">조미김</span></span><span className="hn-sides__desc">帶有香油香氣、微鹹酥脆的海苔。配白飯或包著牛肚炒飯都好吃。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_kkakdugi.jpg" alt="蘿蔔塊泡菜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">蘿蔔塊泡菜 <span className="hn-ko" lang="ko">깍두기</span></span><span className="hn-sides__desc">切成一口大小的蘿蔔拌上醬料，爽脆又清爽。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_oimuchim.jpg" alt="涼拌小黃瓜" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">涼拌小黃瓜 <span className="hn-ko" lang="ko">오이무침</span></span><span className="hn-sides__desc">小黃瓜拌上酸甜的醬料，清脆爽口。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_jinmichae_v5.jpg" alt="醬炒魷魚絲" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">醬炒魷魚絲 <span className="hn-ko" lang="ko">진미채</span></span><span className="hn-sides__desc">有嚼勁的魷魚絲拌上鹹香醬油醬汁，越吃越香。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_myeolchi_v4.jpg" alt="醬炒小魚乾" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">醬炒小魚乾 <span className="hn-ko" lang="ko">멸치</span></span><span className="hn-sides__desc">香脆小魚乾加上醬油醬汁，鹹香有層次。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_herringroe.jpg" alt="鹹鯡魚卵" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">鹹鯡魚卵 <span className="hn-ko" lang="ko">청어알 젓갈</span></span><span className="hn-sides__desc">一咬就啵啵爆開的鯡魚卵，鹹香鮮味十足。放在熱白飯上，用海苔包著吃更好吃。</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_egg.jpg" alt="韓式蒸蛋" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">韓式蒸蛋 <span className="hn-ko" lang="ko">계란찜</span></span><span className="hn-sides__desc">蒸得軟嫩濕潤，味道清淡香醇。帶小朋友或不吃辣的客人，店家會提供。</span></div></li></ul></div>
  <div className="hn-note"><p className="t-body"><strong>過敏提醒</strong>沙拉有花生粉，鹹鯡魚卵是魚卵。告訴我們就會幫你去掉。</p></div>
 </div>
</div></section>

<section className="tpl tpl-list-tags hn-subtle" id="clean"><div className="lp-container"><div className="tpl-list-tags__grid">
 <div className="tpl-list-tags__head">
  <h2 className="t-h3">不怕油煙、不沾味</h2>
  <p className="t-body-lg c-secondary hn-clean__lead">1982年開業至今，店內一直保持乾淨。<br />不用擔心油煙和衣服沾味，可以安心享用。</p>
  <div className="lp-img hn-clean__media hn-photo"><img src="/assets/interior_hall.jpg" alt="乾淨的店內大廳與桌椅座位" width="1600" height="900" loading="lazy" /></div>
 </div>
 <div className="tpl-list-tags__rows">
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">代烤</span><div className="tpl-list-tags__body"><h3 className="t-title">店員全程代烤</h3><p className="t-body c-secondary">不用自己動手，也不怕被油噴到。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">圍裙</span><div className="tpl-list-tags__body"><h3 className="t-title">提供圍裙</h3><p className="t-body c-secondary">衣服不會沾到油。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">除味</span><div className="tpl-list-tags__body"><h3 className="t-title">除味噴霧</h3><p className="t-body c-secondary">吃完可以噴一下，去除衣服上的味道。</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">餐後</span><div className="tpl-list-tags__body"><h3 className="t-title">漱口水</h3><p className="t-body c-secondary">吃完也能清爽出門。</p></div></div>
 </div>
</div></div></section>

<section className="hn-svc" id="evening" aria-labelledby="evening-title">
 <div className="lp-container hn-svc__head"><span className="t-body-lg hn-svc__eyebrow">周邊景點</span><h2 className="t-h2" id="evening-title">吃完走到廣安里看無人機秀</h2><p className="t-body-lg c-secondary">香木家烤腸周邊的推薦景點。飯前飯後都可以散步過去。</p></div>
 <div className="hn-svc__stage">
  <div className="hn-svc__track" role="region" aria-label="周邊景點" tabIndex={0}>
   <div className="hn-svc__slide" data-i="0"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EA%B4%91%EC%95%88%EB%A6%AC%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5" target="_blank" rel="noopener" data-spot="drone_show"><div className="lp-img hn-photo"><img src="/assets/spot_drone_v6.jpg" alt="廣安里M無人機燈光秀" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">廣安里M無人機燈光秀</h3><span className="hn-spot__map">Google 地圖<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">每週六晚上，數百架無人機點亮廣安大橋上空。從本店步行約10分鐘，就能在廣安里海邊觀賞。</p></div></a></div>
   <div className="hn-svc__slide" data-i="1"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%95%B4%EC%9A%B4%EB%8C%80%20%EB%B8%94%EB%A3%A8%EB%9D%BC%EC%9D%B8%ED%8C%8C%ED%81%AC%20%EB%AF%B8%ED%8F%AC%EC%A0%95%EA%B1%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="blue_line_park"><div className="lp-img hn-photo"><img src="/assets/spot_blueline.jpg" alt="海雲台藍線公園" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">海雲台藍線公園</h3><span className="hn-spot__map">Google 地圖<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">搭乘繽紛的天空膠囊列車或海岸列車，沿著海雲台到松亭的海岸線欣賞大海。</p></div></a></div>
   <div className="hn-svc__slide" data-i="2"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%99%A9%EB%A0%B9%EC%82%B0%20%EC%A0%84%EB%A7%9D%EC%89%BC%ED%84%B0" target="_blank" rel="noopener" data-spot="hwangnyeongsan"><div className="lp-img hn-photo"><img src="/assets/spot_hwangnyeong_v3.jpg" alt="荒嶺山夜景" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">荒嶺山夜景</h3><span className="hn-spot__map">Google 地圖<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">從展望台眺望夕陽與釜山的城市燈火。從本店搭計程車很快就能抵達。</p></div></a></div>
   <div className="hn-svc__slide" data-i="3"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%88%98%EC%98%81%EB%A7%8C%EC%9A%94%ED%8A%B8%EA%B2%BD%EA%B8%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="yacht"><div className="lp-img hn-photo"><img src="/assets/spot_yacht.jpg" alt="廣安里遊艇之旅" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">廣安里遊艇之旅</h3><span className="hn-spot__map">Google 地圖<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">搭乘遊艇從海上欣賞廣安大橋與釜山風景，黃昏與夜間航班特別受歡迎。</p></div></a></div>
   <div className="hn-svc__slide" data-i="4"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%8A%A4%ED%8C%8C%EB%9E%9C%EB%93%9C%20%EC%84%BC%ED%85%80%EC%8B%9C%ED%8B%B0" target="_blank" rel="noopener" data-spot="spa_land"><div className="lp-img hn-photo"><img src="/assets/spot_spaland_v2.jpg" alt="Centum City SPA LAND" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Centum City SPA LAND</h3><span className="hn-spot__map">Google 地圖<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">位於新世界百貨Centum City內的大型汗蒸幕，有溫泉浴池與各式主題烤箱，體驗韓式放鬆。</p></div></a></div>
  </div>
 </div>
 <div className="lp-container"><div className="hn-note hn-svc__note">
  <p className="t-body"><strong>10月〜2月</strong>無人機秀 19:00・21:00，建議17:00左右來吃晚餐。</p>
  <p className="t-body"><strong>3月〜9月</strong>無人機秀 20:00・22:00，建議18:00左右來吃晚餐。</p>
  <p className="t-body-sm c-tertiary">表演時間可能因天氣或活動調整，出發前請確認官方公告。</p>
 </div></div>
</section>

<section className="hn-sec hn-subtle" id="location"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>交通方式</h2>
 <p className="t-body-lg c-secondary hn-loc__lead">廣安里海水浴場步行10分鐘。從西面、海雲台搭地鐵2號線不用轉車。</p>
 <div className="hn-loc">
  <div className="lp-img lp-img--3x2 hn-photo hn-map"><img src="/assets/map_zhtw_v2.svg" alt="南川站1號出口到香木家烤腸的地圖（步行5分鐘）" width="850" height="567" loading="lazy" /></div>
  <div className="hn-loc__card">
   <dl>
    <div><dt className="t-caption c-tertiary">地址</dt><dd className="t-body-lg" style={{ fontWeight: "700" }}>釜山廣域市 水營區 南川洞路9號街 27</dd></div>
    <div><dt className="t-caption c-tertiary">搭計程車時，請把這個地址給司機看</dt><dd className="t-body hn-copy"><span lang="ko" id="hn-addr">부산 수영구 남천동로9번길 27</span><button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" id="hn-copy-btn">複製</button></dd></div>
    <div><dt className="t-caption c-tertiary">從廣安里</dt><dd className="t-body">廣安里海水浴場右側盡頭步行約10分鐘</dd></div>
    <div><dt className="t-caption c-tertiary">地鐵</dt><dd className="t-body">2號線 南川站1號出口，步行5分鐘</dd></div>
    <div><dt className="t-caption c-tertiary">從釜山站</dt><dd className="t-body">在西面轉乘2號線</dd></div>
   </dl>
   <div className="hn-loc__btns">
    <a className="lp-btn hn-mapbtn" href="https://naver.me/xpr1zBIL"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/naver.png" alt="" width="22" height="22" /></span>在 NAVER 地圖查看</a>
    
    <a className="lp-btn hn-mapbtn" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/google.png" alt="" width="22" height="22" /></span>在 Google 地圖查看</a>
   </div>
  </div>
 </div>
</div></section>

<section className="hn-sec" id="faq"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>常見問題</h2>
 <div className="lp-acc hn-faq">
  <div className="lp-acc__item is-open"><button className="lp-acc__head" aria-expanded="true">一個人可以去嗎？</button><div className="lp-acc__panel t-body-sm">可以。一個人來的話，燒烤2份起就可以點。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">有中文菜單嗎？有會說中文的店員嗎？</button><div className="lp-acc__panel t-body-sm">有中文菜單，也有會說中文的店員。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">可以刷卡嗎？</button><div className="lp-acc__panel t-body-sm">可以，也接受海外發行的信用卡。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">不吃牛肉的人可以吃什麼？</button><div className="lp-acc__panel t-body-sm">韓式大醬湯和米飯不含牛肉。燒烤、牛肚炒飯和烤腸火鍋都是牛肉。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">帶小孩或長輩方便嗎？</button><div className="lp-acc__panel t-body-sm">有兒童椅，嬰兒車和行李箱可以寄放。全為桌椅座位，也有5人、12人、20人以上的包廂。不吃辣的小朋友可以吃韓式蒸蛋。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">衣服會沾到味道嗎？</button><div className="lp-acc__panel t-body-sm">店裡有提供圍裙和除味噴霧。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">需要訂位嗎？</button><div className="lp-acc__panel t-body-sm">平日幾乎不用排隊，週末可能要等。14〜15點、17〜18點比較空。包廂和團體建議事先透過電話或 NAVER 預約。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">營業時間和公休日？</button><div className="lp-acc__panel t-body-sm">12:00〜22:00（最後點餐21:00），沒有休息時間。每月第2、第4個週日，以及農曆新年、中秋節當天和1月1日公休。</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">可以外帶嗎？</button><div className="lp-acc__panel t-body-sm">在店內用餐的客人，可以外帶牛肚炒飯和烤腸火鍋。不提供外送。</div></div>
 </div>
</div></section>

</main>

<footer className="lp-footer hn-subtle"><div className="lp-container">
 <div className="hn-info">
  <div><p className="lp-footer__title">營業時間</p><p className="t-body-sm c-secondary">每天 12:00〜22:00（最後點餐 21:00）<br />沒有休息時間</p></div>
  <div><p className="lp-footer__title">公休日</p><p className="t-body-sm c-secondary">每月第2、第4個週日<br />農曆新年、中秋節當天、1月1日</p></div>
  <div><p className="lp-footer__title">聯絡方式</p><p className="t-body-sm c-secondary">+82-51-622-6727<br />釜山廣域市 水營區 南川洞路9號街 27</p></div>
 </div>
 <div className="lp-footer__legal">香木家烤腸(<span lang="ko">향나무집</span>)&middot; 負責人 <span lang="ko">남운희</span> &middot; 營業登記號碼 617-08-48147<br />Copyright ⓒ 2026 香木家烤腸 All Rights Reserved.</div>
</div></footer>

<div className="hn-floating">
 <div className="lp-cta-bar" data-theme="dark">
  <a className="lp-btn lp-btn--secondary" href="tel:+82516226727">撥打電話</a>
  
  <a className="lp-btn lp-btn--primary" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57" style={{ background: "#D01103", color: "#fff" }}>Google 預訂</a>
 </div>
</div></>
  );
}
