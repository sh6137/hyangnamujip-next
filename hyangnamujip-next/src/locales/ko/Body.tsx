// Converted from the approved static landing page (hyangnamujip-ko/index.html).
// Markup and class names are kept 1:1 so the existing CSS renders identically.

// React does not render the `muted` attribute on the server, which breaks
// autoplay on iOS. The hero video is injected as raw HTML to keep it.
const HERO_VIDEO = "<video class=\"hn-hero__video\" autoplay muted loop playsinline preload=\"metadata\" poster=\"/assets/hero_poster_v3.jpg\" aria-hidden=\"true\"><source src=\"/assets/hero_sm_v4.mp4\" type=\"video/mp4\" media=\"(max-width: 767px)\"><source src=\"/assets/hero_v4.mp4\" type=\"video/mp4\"></video>";

export default function Body() {
  return (
<><header className="hn-header">
 <div className="lp-container hn-header__in">
  <a className="hn-brand" href="#top"><img src="/assets/logo_v4.svg" alt="향나무집" width="223" height="58" /></a>
  <nav className="hn-nav" aria-label="주요 메뉴">
   <a href="#about">가게 소개</a><a href="#menu">메뉴</a><a href="#room">룸</a><a href="#location">오시는 길</a>
  </nav>
  <nav className="hn-lang" aria-label="언어 선택">
   <a href="/" hrefLang="ko" aria-current="page"><span className="flag"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" rx="3" fill="#fff" stroke="#e3e2e2" strokeWidth={0.75} /><circle cx="15" cy="10" r="4" fill="#cd2e3a" /><path d="M15 10A2 2 0 0 0 15 14 4 4 0 0 0 15 6 2 2 0 0 1 15 10Z" fill="#0047a0" /><circle cx="15" cy="8" r="2" fill="#cd2e3a" /><circle cx="15" cy="12" r="2" fill="#0047a0" /><g fill="#000"><g transform="translate(7.18 4.79) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g><g transform="translate(22.82 15.21) rotate(-56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(22.82 4.79) rotate(56.31)"><rect x="-2.30" y="-1.33" width="2.02" height="0.62" /><rect x="0.28" y="-1.33" width="2.02" height="0.62" /><rect x="-2.30" y="-0.31" width="4.60" height="0.62" /><rect x="-2.30" y="0.71" width="2.02" height="0.62" /><rect x="0.28" y="0.71" width="2.02" height="0.62" /></g><g transform="translate(7.18 15.21) rotate(56.31)"><rect x="-2.30" y="-1.33" width="4.60" height="0.62" /><rect x="-2.30" y="-0.31" width="2.02" height="0.62" /><rect x="0.28" y="-0.31" width="2.02" height="0.62" /><rect x="-2.30" y="0.71" width="4.60" height="0.62" /></g></g></svg></span><span className="t">KO</span></a>
   <a href="/en" hrefLang="en"><span className="flag"><svg viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" rx="2" fill="#fff" /><g fill="#b22234"><rect y="0" width="20" height="2" /><rect y="4" width="20" height="2" /><rect y="8" width="20" height="2" /><rect y="12" width="20" height="2" /></g><rect width="9" height="8" fill="#3c3b6e" /></svg></span><span className="t">EN</span></a>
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
   <h1 className="t-h2">44년의 정직함과 정성을 담아,<br />부산 양곱창 전문점 향나무집</h1>
   <p className="t-title tpl-hero-visual__sub">남천역 1번 출구 도보 5분 &middot; 광안리해수욕장 도보 10분 내외</p>
  </div>
 </div>
 <div className="tpl-hero-visual__media hero-media" dangerouslySetInnerHTML={{ __html: HERO_VIDEO }} />
</section>

<section className="tpl tpl-list-defs hn-subtle" id="about"><div className="lp-container"><div className="tpl-list-defs__grid">
 <div className="tpl-list-defs__head"><h2 className="t-h3">향나무집은<br />부산 남천동의 양곱창 전문점이에요</h2><p className="t-body-sm c-secondary tpl-list-defs__body">특양&middot;양&middot;대창&middot;곱창을 직원이 테이블에서 직접 구워드려요.<br />구이를 드신 뒤에는 양 볶음밥, 된장찌개, 곱창전골로 식사하실 수 있어요.<br />룸이 다양하게 준비되어 있어 부모님 식사, 모임, 회식 자리로도 좋아요.</p></div>
 <div className="tpl-list-defs__cols">
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>1982년 개업</strong><p className="t-body-sm c-secondary">남천동에서 40년 넘게 양곱창을 구워왔어요.</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>블루리본 서베이</strong><p className="t-body-sm c-secondary">2018년부터 수록되고 있어요.</p></div>
  <div className="tpl-list-defs__col"><strong className="t-body-lg" style={{ fontWeight: "700" }}>남천역 도보 5분</strong><p className="t-body-sm c-secondary">1번 출구로 나와 5분 정도 걸어오시면 돼요. 광안리해수욕장까지는 걸어서 10분 내외예요.</p></div>
 </div>
</div></div></section>

<section className="tpl tpl-feat" id="menu"><div className="lp-container">
 <div className="tpl-feat-rows__grid">
  <div><div className="tpl-feat-head"><span className="lp-badge">메뉴</span><h2 className="t-h2">양곱창 구이</h2></div><p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>1인분 180g, 직원이 직접 구워드려요.</p></div>
  <div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">특양 <span className="hn-price">29,000원</span></h3><p className="t-body-lg c-secondary">양 중에서도 가장 두툼하고 부드러운 부위만 골랐어요. 기름기 없이 담백하고, 씹을수록 아삭아삭한 식감이 살아나요. 단백질이 풍부해 부담 없이 드시기 좋아요.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_teukyang_v2.jpg" alt="숯불 위에서 굽고 있는 특양" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">양 <span className="hn-price">25,000원</span></h3><p className="t-body-lg c-secondary">담백하고 아삭아삭한 양곱창집의 기본. 특양보다 얇아서 쫄깃한 식감이 더 또렷해요.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_yang_v3.jpg" alt="숯불 위에서 굽고 있는 양" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">대창 <span className="hn-price">25,000원</span></h3><p className="t-body-lg c-secondary">고소함이 진한 부위예요. 느끼해질 때쯤 마늘 소스 속 양파를 올려 드세요. 끝까지 맛있게 드실 수 있어요.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_daechang.jpg" alt="숯불 위에서 굽고 있는 대창" width="1200" height="800" loading="lazy" /></div></div>
   <div className="tpl-feat-rows__item"><div className="tpl-feat-rows__text"><h3 className="t-title">곱창 <span className="hn-price">25,000원</span></h3><p className="t-body-lg c-secondary">대창보다 기름은 적고, 속에 꽉 찬 곱이 진하고 쌉싸름한 맛을 내요. 곱창 본연의 맛을 좋아하는 분께 추천해요.</p></div><div className="lp-img hn-photo"><img src="/assets/menu_gopchang_v5.jpg" alt="숯불 위에서 굽고 있는 곱창" width="1200" height="800" loading="lazy" /></div></div>
  </div>
 </div>

 <div className="hn-note">
  <p className="t-body"><strong>주문 안내</strong> 구이는 합계 3인분부터 주문 가능해요. 단, 특양만 주문하실 경우 2인분부터 주문 가능해요.<br />1인 방문은 2인분부터 주문할 수 있어요.</p>
  <p className="t-body"><strong>둘이 오셨다면</strong> 특양 2인분 + 대창 1인분을 가장 많이 드시고, 양 볶음밥으로 마무리하세요.</p>
  <p className="t-body"><strong>맵기 조절</strong> 주문할 때 말씀해 주시면 맞춰 드려요.</p>
  <p className="t-body"><strong>담백하게 드시려면</strong> 특양은 양념 없이 굽는 &apos;백양&apos;으로도 준비해 드려요.</p>
 </div>

 <div className="hn-menu-extra">
  <h3 className="t-h2">식사</h3>
  <p className="t-body-lg c-secondary" style={{ margin: "var(--space-4) 0 0" }}>구이를 드신 뒤 즐기는 식사 메뉴예요.</p>
  <div className="lp-list" style={{ marginTop: "var(--space-6)" }}>
   <div className="lp-row"><div><div className="t-title">된장찌개 + 밥</div><div className="lp-row__meta">1인 기준</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>3,000원</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_stew_v3.jpg" alt="된장찌개 + 밥" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">된장찌개 + 양 볶음밥</div><div className="lp-row__meta">1인 기준 &middot; 양을 잘게 다져 넣은 볶음밥</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>6,000원</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_friedrice_v2.jpg" alt="된장찌개 + 양 볶음밥" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">곱창전골</div><div className="lp-row__meta">중 2~3인 &middot; 대 4인 이상</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>중 30,000원 &middot; 대 43,000원</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_hotpot_v3.jpg" alt="곱창전골" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">공기밥</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>1,000원</div></div><div className="lp-row__thumb"><div className="lp-img lp-img--3x2 hn-photo"><img src="/assets/menu_rice_v4.jpg" alt="공기밥" width="1200" height="800" loading="lazy" /></div></div></div>
   <div className="lp-row"><div><div className="t-title">우동 사리 &middot; 라면 사리</div><div className="t-body-lg hn-price" style={{ marginTop: 8 }}>2,000원</div></div></div>
  </div>
  <div className="hn-note hn-note--tight">
   <p className="t-body"><strong>점심식사</strong> 점심에는 곱창전골을 단독으로 주문하실 수 있고, 저녁에는 구이를 드신 뒤 식사로 주문 가능합니다.</p>
   <p className="t-body"><strong>반찬&middot;소스</strong> 가게에서 제철 재료로 직접 만들어 계절에 따라 조금씩 바뀌어요.<br />부족한 반찬은 말씀해 주시면 더 가져다드려요.</p>
  </div>
 </div>
</div></section>

<section className="tpl tpl-list-tags hn-subtle" id="why"><div className="lp-container"><div className="tpl-list-tags__grid">
 <div className="tpl-list-tags__head">
  <h2 className="t-h3">오래된 집이지만,<br />깨끗하고 편안하게</h2>
  <p className="t-body-lg c-secondary hn-clean__lead">1982년부터 이어온 집이지만, 매장은 늘 깨끗하게 관리하고 있어요.<br />냄새나 옷 걱정 없이 편하게 드실 수 있도록 준비해 두었어요.</p>
  <div className="lp-img hn-clean__media hn-photo"><img src="/assets/interior_hall.jpg" alt="깨끗한 매장 홀과 테이블 좌석" width="1600" height="900" loading="lazy" /></div>
 </div>
 <div className="tpl-list-tags__rows">
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">굽기</span><div className="tpl-list-tags__body"><h3 className="t-title">직원이 직접 구워드려요</h3><p className="t-body c-secondary">구이는 직원이 테이블에서 직접 구워드려요.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">매장</span><div className="tpl-list-tags__body"><h3 className="t-title">좌식 없이 전 좌석 테이블</h3><p className="t-body c-secondary">좌식이 없어 다리 편하게, 전 좌석 테이블로 앉으실 수 있어요.</p></div></div>
  <div className="tpl-list-tags__row"><span className="lp-badge c-brand">편의</span><div className="tpl-list-tags__body"><h3 className="t-title">아기 의자 &middot; 유모차 &middot; 캐리어 &middot; 와이파이</h3><p className="t-body c-secondary">아기 의자가 있고 유모차와 캐리어도 들어올 수 있어요. 와이파이도 됩니다.</p></div></div>
 </div></div></div></section>

<section className="tpl tpl-list-thumbs" id="room"><div className="lp-container">
 <h2 className="t-h3">부모님 식사부터 회식까지,<br />인원에 맞춰 고르는 룸</h2>
 <div className="tpl-list-thumbs__grid">
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_5_v2.jpg" alt="5인 룸 · 부모님 · 가족 식사" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>5인 룸</strong><span className="t-caption c-tertiary">부모님 &middot; 가족 식사</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_12_v2.jpg" alt="12인 룸 · 모임 · 회식" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>12인 룸</strong><span className="t-caption c-tertiary">모임 &middot; 회식</span></div></article>
  <article className="tpl-list-thumbs__card"><div className="lp-img hn-photo"><img src="/assets/room_large_v2.jpg" alt="대형 룸 · 20인 이상 단체 회식" width="1000" height="600" loading="lazy" /></div><div className="tpl-list-thumbs__info"><strong className="t-body-lg" style={{ fontWeight: "700" }}>대형 룸</strong><span className="t-caption c-tertiary">20인 이상 단체 회식</span></div></article>
 </div>
</div></section>

<section className="hn-sec hn-subtle" id="location"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>오시는 길</h2>
 <div className="hn-loc">
  <div className="lp-img lp-img--3x2 hn-photo hn-map"><img src="/assets/map_ko_v6.svg" alt="남천역 1번 출구에서 향나무집까지 도보 5분 약도" width="850" height="567" loading="lazy" /></div>
  <div className="hn-loc__card">
   <dl>
    <div><dt className="t-caption c-tertiary">주소</dt><dd className="t-body-lg" style={{ fontWeight: "700" }}>부산광역시 수영구 남천동로9번길 27</dd></div>
    <div><dt className="t-caption c-tertiary">지하철</dt><dd className="t-body">2호선 남천역 1번 출구에서 도보 5분</dd></div>
    <div><dt className="t-caption c-tertiary">광안리해수욕장</dt><dd className="t-body">해수욕장 우측 끝에서 도보 10분 내외</dd></div>
    <div><dt className="t-caption c-tertiary">주차</dt><dd className="t-body">가게 앞 1~2대<br />가게 인근 대림주차장&middot;남천 민영 주차장 이용 시 주차비 일부 지원</dd></div>
   </dl>
   <div className="hn-loc__btns">
    <a className="lp-btn hn-mapbtn" href="https://naver.me/xpr1zBIL"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/naver.png" alt="" width="22" height="22" /></span>네이버 지도에서 보기</a>
    <a className="lp-btn hn-mapbtn" href="https://maps.app.goo.gl/tQ8NtBrm9z5Z7ij57"><span className="hn-mapbtn__logo" aria-hidden="true"><img src="/assets/google.png" alt="" width="22" height="22" /></span>구글 지도에서 보기</a>
   </div>
  </div>
 </div>
</div></section>

<section className="hn-sec" id="faq"><div className="lp-container">
 <h2 className="t-h2" style={{ margin: "0" }}>자주 묻는 질문</h2>
 <div className="lp-acc hn-faq">
  <div className="lp-acc__item is-open"><button className="lp-acc__head" aria-expanded="true">주차할 수 있나요?</button><div className="lp-acc__panel t-body-sm">가게 앞 자리가 비어 있으면 주차하실 수 있어요. 가게 인근 대림주차장과 남천 민영 주차장에 주차하시면 주차비 일부를 지원해 드려요.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">혼자 가도 되나요?</button><div className="lp-acc__panel t-body-sm">네, 혼자 오셔도 돼요. 혼자 오시면 구이는 2인분부터 주문하실 수 있어요.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">단체 회식이나 룸 예약이 되나요?</button><div className="lp-acc__panel t-body-sm">네, 가능해요. 5인, 12인, 20인 이상 룸이 있어 인원에 맞춰 고르실 수 있어요.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">아이와 함께 가도 되나요?</button><div className="lp-acc__panel t-body-sm">네, 아기 의자가 있어요. 말씀해 주시면 된장찌개를 맵지 않게 끓여 아이 식사로 준비해 드려요.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">옷에 냄새가 배지 않을까요?</button><div className="lp-acc__panel t-body-sm">나가실 때 뿌리실 수 있도록 탈취제와 얼룩 제거제를 준비해 두었어요.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">광안리에서 향나무집까지 얼마나 걸리나요?</button><div className="lp-acc__panel t-body-sm">광안리해수욕장에서 걸어서 10분 정도예요. 지하철은 2호선 남천역 1번 출구에서 도보 5분이에요.</div></div>
  <div className="lp-acc__item"><button className="lp-acc__head" aria-expanded="false">향나무집 영업시간과 휴무일은 언제인가요?</button><div className="lp-acc__panel t-body-sm">매일 낮 12시부터 밤 10시까지 영업하고(주문 마감 밤 9시), 브레이크타임은 없어요. 매월 둘째&middot;넷째 일요일에 쉬고, 공휴일에 따라 바뀔 수 있어요.</div></div>
 </div>
</div></section>

</main>

<footer className="lp-footer hn-subtle"><div className="lp-container">
 <div className="hn-info">
  <div><p className="lp-footer__title">영업시간</p><p className="t-body-sm c-secondary">매일 12:00~22:00 (주문 마감 21:00)<br />브레이크타임 없음</p></div>
  <div><p className="lp-footer__title">휴무</p><p className="t-body-sm c-secondary">매월 둘째&middot;넷째 일요일<br />설날&middot;추석&middot;1월 1일 당일</p></div>
  <div><p className="lp-footer__title">연락처</p><p className="t-body-sm c-secondary">051-622-6727<br />부산광역시 수영구 남천동로9번길 27</p></div>
 </div>
 <div className="lp-footer__legal">상호 향나무집 &middot; 대표자 남운희 &middot; 사업자등록번호 617-08-48147<br />Copyright ⓒ 2026 향나무집 All Rights Reserved.</div>
</div></footer>

<div className="hn-floating">
 <div className="lp-cta-bar" data-theme="dark">
  <a className="lp-btn lp-btn--secondary" href="tel:+82516226727">전화 051-622-6727</a>
  <a className="lp-btn lp-btn--primary" href="https://naver.me/xpr1zBIL" style={{ background: "#D01103", color: "#fff" }}>네이버 예약</a>
 </div>
</div></>
  );
}
