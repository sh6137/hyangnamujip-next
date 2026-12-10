// Converted from the approved static landing page (hyangnamujip-en/index.html).
// Markup and class names are kept 1:1 so the existing CSS renders identically.

// React does not render the `muted` attribute on the server, which breaks
// autoplay on iOS. The hero video is injected as raw HTML to keep it.
const HERO_VIDEO = "<video class=\"hn-hero__video\" autoplay muted loop playsinline preload=\"metadata\" poster=\"/assets/hero_poster_v3.jpg\" aria-hidden=\"true\"><source src=\"/assets/hero_sm_v4.mp4\" type=\"video/mp4\" media=\"(max-width: 767px)\"><source src=\"/assets/hero_v4.mp4\" type=\"video/mp4\"></video>";

export default function Body() {
  return (
<><header className="hn-header">
 <div className="lp-container hn-header__in">
  <a className="hn-brand" href="#top"><img src="/assets/logo_v4.svg" alt="Hyangnamujip (향나무집)" width="223" height="58" /></a>
  <nav className="hn-nav" aria-label="Main">
   <a href="#guide">What is it?</a><a href="#menu">Menu</a><a href="#room">Rooms</a><a href="#location">Getting here</a><a href="#faq">FAQ</a>
  </nav>
  <nav className="hn-lang" aria-label="Language">
   <a href="/" hrefLang="ko"><span className="flag"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="3" fill="#fff" stroke="#e3e2e2" strokeWidth={0.75} /><circle cx="15" cy="10" r="4" fill="#cd2e3a" /><path d="M15 10A2 2 0 0 0 15 14 4 4 0 0 0 15 6 2 2 0 0 1 15 10Z" fill="#0047a0" /><circle cx="15" cy="8" r="2" fill="#cd2e3a" /><circle cx="15" cy="12" r="2" fill="#0047a0" /><g fill="#000"><g transform="translate(7.18 4.79) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g><g transform="translate(22.82 15.21) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(22.82 4.79) rotate(56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(7.18 15.21) rotate(56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g></g></svg></span><span className="t">KO</span></a>
   <a href="/en" hrefLang="en" aria-current="page"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" /><g fill="#b22234"><rect y="0" width="20" height="2" /><rect y="4" width="20" height="2" /><rect y="8" width="20" height="2" /><rect y="12" width="20" height="2" /></g><rect width="9" height="8" fill="#3c3b6e" /></svg></span><span className="t">EN</span></a>
   <a href="/ja" hrefLang="ja"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" stroke="#e3e2e2" strokeWidth={0.5} /><circle cx="10" cy="7" r="3.1" fill="#bc002d" /></svg></span><span className="t">日本語</span></a>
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
   <h1 className="t-h2">Hyangnamujip<br />Busan&apos;s charcoal-grilled beef tripe and gopchang,<br className="hn-br-lg" /> cooked at your table</h1>
   <p className="t-title tpl-hero-visual__sub"><span lang="ko">향나무집</span> &middot; 5 min walk from Namcheon Station &middot; 10 min walk to Gwangalli Beach</p>
  </div>
 </div>
 <div className="tpl-hero-visual__media hero-media" dangerouslySetInnerHTML={{ __html: HERO_VIDEO }} />
</section>

<section className="tpl tpl-list-defs hn-subtle" id="about"><div className="lp-container"><div className="tpl-list-defs__grid">
 <div className="tpl-list-defs__head"><h2 className="t-h3">Hyangnamujip is a gopchang restaurant near Gwangalli Beach, Busan</h2><p className="t-body-sm c-secondary tpl-list-defs__body">We grill four cuts of beef tripe and intestines over charcoal, and our staff cook everything at your table. After the grill, finish with Beef Tripe Fried Rice, Soybean Paste Stew, or a spicy Beef Intestine Hot Pot.</p></div>
 <div className="tpl-list-defs__cols">
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>Open since 1982</strong><p className="t-body-sm c-secondary">Over 40 years in the same neighborhood.</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>Blue Ribbon Survey</strong><p className="t-body-sm c-secondary">Listed since 2018 in Korea&apos;s restaurant guide.</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>5 minutes from the subway</strong><p className="t-body-sm c-secondary">Namcheon Station, Exit 1. Gwangalli Beach is a 10 minute walk.</p></div>
 </div>
</div></div></section>

<section className="tpl tpl-sum-split" id="guide">
 <div className="lp-container">
  <div className="tpl-sum-split__grid">
   <div className="tpl-sum-split__text">
    <div className="tpl-sum-split__head"><span className="lp-badge lp-badge--lg">First time?</span><h2 className="t-h2">New to yanggopchang? Start here</h2></div>
    <div className="lp-acc lp-acc--flat tpl-sum-split__acc">
     <div className="lp-acc__item is-open"><button className="lp-acc__head" aria-expanded="true">What is yanggopchang?</button><div className="lp-acc__panel c-secondary">Yanggopchang is Korean barbecue made with beef tripe and intestines instead of steak cuts. It is one of Busan&apos;s signature foods, and Hyangnamujip has grilled it in Namcheon-dong since 1982.</div></div>
     <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Is &quot;yang&quot; lamb?</button><div className="lp-acc__panel c-secondary">No. &quot;Yang&quot; means beef tripe, the first stomach of the cow. &quot;Gopchang&quot; is the small intestine and &quot;daechang&quot; is the large intestine. Everything on our grill menu is beef.</div></div>
     <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">How is it cooked and eaten?</button><div className="lp-acc__panel c-secondary">The cuts are marinated, then grilled over charcoal until the outside chars. Our staff grill for you and tell you when each piece is ready. Eat it with the dipping sauces and side dishes, then finish with fried rice or stew.</div></div>
     <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">What does it taste like?</button><div className="lp-acc__panel c-secondary">The appeal is texture. Tripe is lean and clean-tasting with a crisp bite. The intestines are richer and softer, closer to a fatty cut of beef.</div></div>
     <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">What should I order first?</button><div className="lp-acc__panel c-secondary">Order Premium Beef Tripe (teukyang). It is the leanest, mildest cut, and the one most people like right away.</div></div>
    </div>
   </div>
   <div className="tpl-sum-split__media"><div className="lp-img lp-img--xl" dangerouslySetInnerHTML={{ __html: "<video src=\"/assets/grill_v1.mp4\" poster=\"/assets/grill_poster_v1.jpg\" autoplay muted loop playsinline preload=\"metadata\" aria-label=\"Staff grilling beef tripe over charcoal at the table\"></video>" }} /></div>
  </div>
 </div>
</section>

<section className="tpl tpl-feat hn-subtle" id="menu"><div className="lp-container">
 <div className="tpl-feat-rows__grid">
  <div><div className="tpl-feat-head"><span className="lp-badge">Menu</span><h2 className="t-h2">Gopchang &amp; Beef Tripe BBQ</h2></div><p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>180 g per serving, grilled by our staff. All four cuts are beef.</p></div>
  <div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">Premium Beef Tripe <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">특양</span><br /><span className="hn-price">29,000 won</span></h3><p className="t-body-lg c-secondary">The thickest, most tender part of the tripe. Lean and clean-tasting, with a crisp bite. High in protein.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_teukyang_v2.jpg" alt="Premium beef tripe (teukyang) grilling over charcoal" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">Beef Tripe <span className="hn-ko" lang="ko">양</span><br /><span className="hn-price">25,000 won</span></h3><p className="t-body-lg c-secondary">The classic. Thinner than Premium Beef Tripe, with a chewier bite.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_yang_v3.jpg" alt="Beef tripe (yang) grilling over charcoal" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">Beef Large Intestine <span className="hn-best">BEST</span> <span className="hn-ko" lang="ko">대창</span><br /><span className="hn-price">25,000 won</span></h3><p className="t-body-lg c-secondary">The richest cut, deeply savory. Eat it with the onions from the garlic sauce to keep it fresh to the last piece.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_daechang.jpg" alt="Beef large intestine (daechang) grilling over charcoal" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">Beef Small Intestine <span className="hn-ko" lang="ko">곱창</span><br /><span className="hn-price">25,000 won</span></h3><p className="t-body-lg c-secondary">Less rich than Beef Large Intestine, with a bold, slightly bitter filling. For those who want the full flavor.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_gopchang_v5.jpg" alt="Beef small intestine (gopchang) grilling over charcoal" width="1200" height="800" loading="lazy" /></div></div>
   <div className="hn-combo"><h3 className="t-title hn-combo__title">Combos</h3><div className="lp-list">
    <div className="lp-row"><div><div className="t-title">Beef Tripe &amp; Large Intestine</div><div className="lp-row__meta">180 g per serving &middot; Beef tripe and large intestine together</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000 won</div></div></div>
    <div className="lp-row"><div><div className="t-title">Beef Tripe &amp; Intestine</div><div className="lp-row__meta">180 g per serving &middot; Beef tripe, large and small intestine together</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>25,000 won</div></div></div>
   </div></div>
  </div>
 </div>

 <div className="hn-note hn-note--on-subtle">
  <p className="t-body"><strong>How to order</strong> Grill orders start from 3 servings in total. However, if you order only Premium Beef Tripe, you can order from 2 servings.<br />Dining alone? You can order from 2 servings.</p>
  <p className="t-body"><strong>For two</strong> Most pairs order 2 Premium Beef Tripe and 1 Beef Large Intestine, then finish with Beef Tripe Fried Rice.</p>
  <p className="t-body"><strong>Spice level</strong> Tell us when you order and we will adjust it.</p>
  <p className="t-body"><strong>Prefer it plain?</strong> Premium Beef Tripe is also available salt-grilled, with no marinade (baek-yang).</p>
 </div>

 <div className="hn-menu-extra">
  <h3 className="t-h2">Rice &amp; Meals</h3>
  <p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>Rice and stew dishes to round off the grill.</p>
  <div className="lp-list" style={{ marginTop: "var(--space-6)" }}>
   <div className="lp-row"><div><div className="t-title">Rice + Soybean Paste Stew</div><div className="lp-row__meta">Per person &middot; Contains no beef</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>3,000 won</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_stew_v3.jpg" alt="Rice + Soybean Paste Stew" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">Beef Tripe Fried Rice + Soybean Paste Stew</div><div className="lp-row__meta">Per person &middot; Minimum 2 servings &middot; Fried rice with finely chopped tripe, mildly spicy. Wrap it in the seaweed served on the side. Can be made without chili.</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>6,000 won</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_friedrice_v2.jpg" alt="Beef Tripe Fried Rice + Soybean Paste Stew" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">Beef Intestine Hot Pot</div><div className="lp-row__meta">Medium for 2 to 3 &middot; Large for 4 or more &middot; A spicy stew of tripe and intestines. Ask for the seasoning paste on the side to control the heat.</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>Medium 30,000 won &middot; Large 43,000 won</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_hotpot_v3.jpg" alt="Beef Intestine Hot Pot" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">Steamed Rice</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>1,000 won</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_rice_v4.jpg" alt="Steamed multigrain rice" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">Extra Noodles (Udon or Ramen)</div><div className="lp-row__meta">Only noodles are served. Add them to your hot pot.</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>2,000 won</div></div></div>
  </div>
  <div className="hn-note hn-note--on-subtle hn-note--tight"><p className="t-body"><strong>Lunch</strong> At lunch, you can order the Beef Intestine Hot Pot on its own. At dinner, you can order it as a meal after your grill order.</p></div>
 </div>

 <div className="hn-sides">
  <h3 className="t-h2">Side dishes and sauces</h3>
  <p className="t-body-lg c-secondary hn-sides__lead">Free, and so are refills. We make them in-house with seasonal ingredients, so the lineup changes through the year. The side dishes served with your meal may differ depending on what you order.</p>
  <div className="hn-sides__group"><h4 className="hn-sides__label">Sauces</h4><div className="hn-sauce"><div className="lp-img hn-sauce__img hn-photo"><img src="/assets/sauces.jpg" alt="Gochujang sauce and garlic sauce with onion and chili" width="1200" height="900" loading="lazy" /></div><ul className="hn-sauce__list"><li className="hn-sauce__item"><span className="hn-sides__name">Gochujang sauce <span className="hn-ko" lang="ko">빨간 고추장 소스</span></span><span className="hn-sides__desc">Our house-made gochujang (chili paste) sauce. Mild enough for kids.</span></li><li className="hn-sauce__item"><span className="hn-sides__name">Garlic sauce <span className="hn-ko" lang="ko">마늘 소스</span></span><span className="hn-sides__desc">Garlic sauce with minced onion and chili. Have it with the meat when it starts to feel rich.</span></li></ul></div></div>
  <div className="hn-sides__group"><h4 className="hn-sides__label">Side dishes</h4><ul className="hn-sides__list"><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_yeolmu.jpg" alt="Yeolmu dongchimi" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Yeolmu dongchimi <span className="hn-ko" lang="ko">열무 동치미</span></span><span className="hn-sides__desc">Crunchy young radish in a tangy, cold broth. A summer side that wakes up your appetite.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_dongchimi.jpg" alt="Dongchimi" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Dongchimi <span className="hn-ko" lang="ko">무 동치미</span></span><span className="hn-sides__desc">Crisp sliced radish in a cool, clean broth. A refreshing winter classic.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_lettuce_v3.jpg" alt="Lettuce geotjeori" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Lettuce geotjeori <span className="hn-ko" lang="ko">상추 겉절이</span></span><span className="hn-sides__desc">Fresh lettuce lightly tossed in a savory seasoning. Crisp and bright.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_gungchae_v4.jpg" alt="Gungchae, crunchy seasoned lettuce stems" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Gungchae <span className="hn-ko" lang="ko">궁채</span></span><span className="hn-sides__desc">Made from lettuce stems. Crunchy, with a clean, mild taste.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_salad_v2.jpg" alt="Salad" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Salad <span className="hn-ko" lang="ko">샐러드</span></span><span className="hn-sides__desc">Fresh greens with a light dressing and ground peanuts. Peanut allergy? Tell us when you order and we will leave them off.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_seaweed_v3.jpg" alt="Seasoned seaweed" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Seasoned seaweed <span className="hn-ko" lang="ko">조미김</span></span><span className="hn-sides__desc">Crispy seaweed with sesame oil and a touch of salt. Great with rice and for wrapping the Beef Tripe Fried Rice.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_kkakdugi.jpg" alt="Kkakdugi" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Kkakdugi <span className="hn-ko" lang="ko">깍두기</span></span><span className="hn-sides__desc">Bite-size radish cubes in seasoning. Crunchy and refreshing.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_oimuchim.jpg" alt="Oi-muchim" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Oi-muchim <span className="hn-ko" lang="ko">오이무침</span></span><span className="hn-sides__desc">Fresh cucumber tossed in a light, tangy seasoning. Crisp and refreshing.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_jinmichae_v5.jpg" alt="Jinmichae" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Jinmichae <span className="hn-ko" lang="ko">진미채</span></span><span className="hn-sides__desc">Chewy dried squid strips in a savory soy glaze.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_myeolchi_v4.jpg" alt="Myeolchi" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Myeolchi <span className="hn-ko" lang="ko">멸치</span></span><span className="hn-sides__desc">Small anchovies in a soy glaze. Salty and deeply savory.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_herringroe.jpg" alt="Salted herring roe" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Salted herring roe <span className="hn-ko" lang="ko">청어알 젓갈</span></span><span className="hn-sides__desc">Herring roe that pops as you bite, salty and savory. Put it on warm rice and wrap it in seaweed.</span></div></li><li className="hn-side"><div className="lp-img hn-side__img hn-photo"><img src="/assets/side_egg.jpg" alt="Steamed egg" width="800" height="800" loading="lazy" /></div><div className="hn-side__body"><span className="hn-sides__name">Steamed egg <span className="hn-ko" lang="ko">계란찜</span></span><span className="hn-sides__desc">Soft, moist steamed egg with a mild, nutty taste. Served for children and guests who avoid spicy food.</span></div></li></ul></div>
  <div className="hn-note hn-note--on-subtle"><p className="t-body"><strong>Allergies</strong> The salad has ground peanuts, and the herring roe is fish roe. Tell us and we will leave them off.</p></div>
 </div>
</div></section>

<section className="tpl tpl-list-tags" id="why"><div className="lp-container"><div className="tpl-list-tags__grid">
 <div className="tpl-list-tags__head">
  <h2 className="t-h3">An old restaurant, kept clean and comfortable</h2>
  <p className="t-body-lg c-secondary hn-clean__lead">We have been open since 1982, and we keep the dining room clean every day.<br />Enjoy your meal without worrying about smoke or stains on your clothes.</p>
  <div className="lp-img hn-clean__media hn-photo"><img src="/assets/interior_hall.jpg" alt="Clean dining hall with tables and chairs" width="1600" height="900" loading="lazy" /></div>
 </div>
 <div className="tpl-list-tags__rows">
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">Grill</span><div className="tpl-list-tags__body"><h3 className="t-title">We grill for you</h3><p className="t-body c-secondary">Our staff cook every cut at your table. No guessing when it is done.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">Luggage</span><div className="tpl-list-tags__body"><h3 className="t-title">Suitcases and strollers welcome</h3><p className="t-body c-secondary">Bring them inside and we will keep them while you eat. Easy before check-in or on the way to the station.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">Seating</span><div className="tpl-list-tags__body"><h3 className="t-title">Tables and chairs throughout</h3><p className="t-body c-secondary">No floor seating. High chairs are available for children.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">After</span><div className="tpl-list-tags__body"><h3 className="t-title">Deodorizer and mouthwash</h3><p className="t-body c-secondary">Fabric deodorizer and single-use mouthwash are ready for you after the meal.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">Payment</span><div className="tpl-list-tags__body"><h3 className="t-title">Credit cards accepted</h3><p className="t-body c-secondary">Including cards issued overseas.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">Language</span><div className="tpl-list-tags__body"><h3 className="t-title">English menu and free Wi-Fi</h3><p className="t-body c-secondary">Menus are also available in Japanese and Chinese.</p></div></div>
 </div></div></div></section>

<section className="tpl tpl-list-thumbs hn-subtle" id="room"><div className="lp-container">
 <h2 className="t-h3">Private rooms for families and groups</h2>
 <div className="tpl-list-thumbs__grid">
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_5_v2.jpg" alt="Room for 5 · Families and small groups" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>Room for 5</strong><span className="t-caption c-tertiary">Families and small groups</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_12_v2.jpg" alt="Room for 12 · Gatherings and group dinners" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>Room for 12</strong><span className="t-caption c-tertiary">Gatherings and group dinners</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_large_v2.jpg" alt="Large room · Groups of 20 or more" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>Large room</strong><span className="t-caption c-tertiary">Groups of 20 or more</span></div></article>
 </div>
</div></section>

<section className="hn-svc" id="evening" aria-labelledby="evening-title">
 <div className="lp-container hn-svc__head"><span className="t-body-lg hn-svc__eyebrow">Nearby</span><h2 className="t-h2" id="evening-title">Things to do near Gwangalli and Haeundae</h2><p className="t-body-lg c-secondary">Explore the neighborhood before or after your meal.</p></div>
 <div className="hn-svc__stage">
  <div className="hn-svc__track" role="region" aria-label="Places to visit nearby" tabIndex={0}>
   <div className="hn-svc__slide" data-i="0"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EA%B4%91%EC%95%88%EB%A6%AC%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5" target="_blank" rel="noopener" data-spot="drone_show"><div className="lp-img hn-photo"><img src="/assets/spot_drone_v6.jpg" alt="Gwangalli M Drone Light Show" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Gwangalli M Drone Light Show</h3><span className="hn-spot__map">Google Maps<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">Every Saturday night, hundreds of drones light up the sky above Gwangan Bridge. Watch from Gwangalli Beach, about a 10-minute walk away.</p></div></a></div>
   <div className="hn-svc__slide" data-i="1"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%95%B4%EC%9A%B4%EB%8C%80%20%EB%B8%94%EB%A3%A8%EB%9D%BC%EC%9D%B8%ED%8C%8C%ED%81%AC%20%EB%AF%B8%ED%8F%AC%EC%A0%95%EA%B1%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="blue_line_park"><div className="lp-img hn-photo"><img src="/assets/spot_blueline.jpg" alt="Haeundae Blue Line Park" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Haeundae Blue Line Park</h3><span className="hn-spot__map">Google Maps<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">Ride the colorful Sky Capsule or the Beach Train along the coast from Haeundae to Songjeong, with the open sea right beside you.</p></div></a></div>
   <div className="hn-svc__slide" data-i="2"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%ED%99%A9%EB%A0%B9%EC%82%B0%20%EC%A0%84%EB%A7%9D%EC%89%BC%ED%84%B0" target="_blank" rel="noopener" data-spot="hwangnyeongsan"><div className="lp-img hn-photo"><img src="/assets/spot_hwangnyeong_v3.jpg" alt="Hwangnyeongsan Night View" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Hwangnyeongsan Night View</h3><span className="hn-spot__map">Google Maps<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">Watch the sunset fade into Busan&rsquo;s city lights from the observatory on Hwangnyeongsan Mountain, a short taxi ride from the restaurant.</p></div></a></div>
   <div className="hn-svc__slide" data-i="3"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%88%98%EC%98%81%EB%A7%8C%EC%9A%94%ED%8A%B8%EA%B2%BD%EA%B8%B0%EC%9E%A5" target="_blank" rel="noopener" data-spot="yacht"><div className="lp-img hn-photo"><img src="/assets/spot_yacht.jpg" alt="Gwangalli Yacht Tour" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Gwangalli Yacht Tour</h3><span className="hn-spot__map">Google Maps<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">Cruise past Gwangan Bridge on a yacht and see Busan from the sea. Sunset and night departures are especially popular.</p></div></a></div>
   <div className="hn-svc__slide" data-i="4"><a className="hn-svc__fig hn-spot" href="https://www.google.com/maps/search/?api=1&query=%EC%8A%A4%ED%8C%8C%EB%9E%9C%EB%93%9C%20%EC%84%BC%ED%85%80%EC%8B%9C%ED%8B%B0" target="_blank" rel="noopener" data-spot="spa_land"><div className="lp-img hn-photo"><img src="/assets/spot_spaland_v2.jpg" alt="Spa Land Centum City" width="800" height="800" loading="lazy" /></div><div className="hn-spot__body"><h3 className="hn-spot__name">Spa Land Centum City</h3><span className="hn-spot__map">Google Maps<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className="hn-spot__desc">Relax Korean-style at this large jjimjilbang spa inside Shinsegae Centum City, with hot spring baths and themed sauna rooms.</p></div></a></div>
  </div>
 </div>
 <div className="lp-container"><div className="hn-note hn-svc__note">
  <p className="t-body"><strong>October to February</strong> Shows at 7 pm and 9 pm. Come for dinner around 5 pm.</p>
  <p className="t-body"><strong>March to September</strong> Shows at 8 pm and 10 pm. Come for dinner around 6 pm.</p>
  <p className="t-body-sm c-tertiary">Show times can change with the weather and special events. Check the official schedule before you go.</p>
 </div></div>
</section>

<section className="hn-sec hn-subtle" id="location"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>Getting here</h2>
 <div className="hn-loc">
  <div className="lp-img lp-img--3x2 hn-photo hn-map"><img src="/assets/map_en_v2.svg" alt="Map: Exit 1 of Namcheon Station to Hyangnamujip, a 5-minute walk" width="850" height="567" loading="lazy" /></div>
  <div className="hn-loc__card">
   <dl>
    <div><dt className="t-caption c-tertiary">Address</dt><dd className="t-body-lg" style={{ fontWeight: "700" }}>27 Namcheondong-ro 9beon-gil, Suyeong-gu, Busan</dd></div>
    <div><dt className="t-caption c-tertiary">For taxi drivers and Korean map apps</dt><dd className="t-body hn-copy"><span lang="ko" id="hn-addr">부산광역시 수영구 남천동로9번길 27 향나무집</span><button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" id="hn-copy-btn">Copy</button></dd></div>
    <div><dt className="t-caption c-tertiary">Subway</dt><dd className="t-body">Busan Metro Line 2, Namcheon Station, Exit 1. 5 minute walk.</dd></div>
    <div><dt className="t-caption c-tertiary">From Gwangalli Beach</dt><dd className="t-body">About 10 minutes on foot from the western end of the beach.</dd></div>
    <div><dt className="t-caption c-tertiary">Parking</dt><dd className="t-body">1 to 2 spaces in front. Parking support at two nearby lots: ask our staff.</dd></div>
   </dl>
   <div className="hn-loc__btns">
    
    <a className="lp-btn hn-mapbtn" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/google.png" alt="" width="22" height="22" /></span>Open in Google Maps</a>
    <a className="lp-btn hn-mapbtn" href="https://naver.me/xpr1zBIL"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/naver.png" alt="" width="22" height="22" /></span>Open in Naver Map</a>
   </div>
  </div>
 </div>
</div></section>

<section className="hn-sec" id="faq"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>Frequently asked questions</h2>
 <div className="lp-acc hn-faq">
  <div className="lp-acc__item is-open"><button className="lp-acc__head" aria-expanded="true">Does it smell or taste strong?</button><div className="lp-acc__panel t-body-sm">Our cuts are cleaned and marinated in-house and grilled over charcoal. If you are unsure, start with Premium Beef Tripe, the mildest cut.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Can I come alone?</button><div className="lp-acc__panel t-body-sm">Yes. Solo diners can order from 2 grill servings.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Do you accept foreign credit cards?</button><div className="lp-acc__panel t-body-sm">Yes. We accept credit cards, including cards issued overseas.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Can I bring my suitcase or stroller?</button><div className="lp-acc__panel t-body-sm">Yes. Bring them inside and we will keep them while you eat.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">I don&apos;t eat beef. Can I join my group?</button><div className="lp-acc__panel t-body-sm">Yes. The Soybean Paste Stew and rice contain no beef. All grill items, the Beef Tripe Fried Rice and the Beef Intestine Hot Pot are beef.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Is it good for kids?</button><div className="lp-acc__panel t-body-sm">Yes. We have high chairs, and we serve steamed egg for children and guests who avoid spicy food.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Do I need a reservation?</button><div className="lp-acc__panel t-body-sm">Walk-ins are welcome. Weekdays rarely have a wait. Weekends can. The quietest times are 2 to 3 pm and 5 to 6 pm. For groups and private rooms, reserve ahead.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">What is the difference between gopchang and daechang?</button><div className="lp-acc__panel t-body-sm">Gopchang (Beef Small Intestine) is chewier, with a bold, slightly bitter filling. Daechang (Beef Large Intestine) is softer and richer.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">Can I take food away?</button><div className="lp-acc__panel t-body-sm">Guests who dine in can take away Beef Tripe Fried Rice and Beef Intestine Hot Pot. We do not deliver.</div></div>
 </div>
</div></section>

</main>

<footer className="lp-footer hn-subtle"><div className="lp-container">
 <div className="hn-info">
  <div><p className="lp-footer__title">Hours</p><p className="t-body-sm c-secondary">Daily 12:00 to 22:00 (last order 21:00)<br />No break time</p></div>
  <div><p className="lp-footer__title">Closed</p><p className="t-body-sm c-secondary">2nd and 4th Sunday of each month<br />Lunar New Year&apos;s Day, Chuseok Day, January 1</p></div>
  <div><p className="lp-footer__title">Contact</p><p className="t-body-sm c-secondary">+82-51-622-6727<br />27 Namcheondong-ro 9beon-gil, Suyeong-gu, Busan</p></div>
 </div>
 <div className="lp-footer__legal">Hyangnamujip (<span lang="ko">향나무집</span>) &middot; Representative: Nam Un-hui (<span lang="ko">남운희</span>) &middot; Business Registration No. 617-08-48147<br />Copyright ⓒ 2026 Hyangnamujip All Rights Reserved.</div>
</div></footer>

<div className="hn-floating">
 <div className="lp-cta-bar" data-theme="dark">
  <a className="lp-btn lp-btn--secondary" href="tel:+82516226727">Call<span className="hn-cta-num"> +82-51-622-6727</span></a>
  
  <a className="lp-btn lp-btn--primary" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57" style={{ background: "#D01103", color: "#fff" }}>Reserve on Google</a>
 </div>
</div></>
  );
}
