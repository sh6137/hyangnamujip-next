'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { GA_ID } from '@/lib/site';

type Gtag = (...args: unknown[]) => void;

// GA4 + the five click events agreed on 2026-12-07:
//   click_call        tel: links (header CTA, floating bar)
//   click_naver_map   naver.me links (map button, Korean "네이버 예약" button)
//   click_google_map  Google Maps links to the restaurant (not the nearby-spot cards)
//   copy_address      the address copy button (foreign-language pages)
//   change_language   the language switcher
// Every event carries link_location (floating_bar or the section id) and page_language.
export default function Analytics() {
  useEffect(() => {
    const send = (name: string, el: Element, extra: Record<string, string> = {}) => {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!gtag) return;
      const where = el.closest('.hn-floating')
        ? 'floating_bar'
        : el.closest('section[id]')?.id || (el.closest('header') ? 'header' : 'other');
      gtag('event', name, { link_location: where, page_language: document.documentElement.lang, ...extra });
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      const copy = target.closest('#hn-copy-btn');
      if (copy) return send('copy_address', copy);
      const a = target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (a.closest('.hn-lang')) return send('change_language', a, { language: a.getAttribute('hreflang') || href });
      if (href.startsWith('tel:')) return send('click_call', a);
      if (href.includes('naver.me')) return send('click_naver_map', a);
      if (a.hasAttribute('data-spot')) return;
      if (href.includes('maps.app.goo.gl') || href.includes('google.com/maps')) return send('click_google_map', a);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
