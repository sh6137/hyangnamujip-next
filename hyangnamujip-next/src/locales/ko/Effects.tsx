'use client';

import { useEffect } from 'react';

// Same behaviour as the original inline <script>: accordion, copy button,
// scroll reveal, nearby-spots carousel and floating CTA bar.
export default function Effects() {
  useEffect(() => {
    (function(){
      document.querySelectorAll<HTMLElement>('.lp-acc__head').forEach(function(b){
        b.addEventListener('click',function(){
          var open = b.parentElement.classList.toggle('is-open');
          b.setAttribute('aria-expanded', String(open));
        });
      });
      if(!('IntersectionObserver' in window)) return;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.body.classList.add('js-reveal');
      // hero media reveal on load
      var hero = document.querySelector<HTMLElement>('.hero-media');
      if(hero) requestAnimationFrame(function(){ requestAnimationFrame(function(){ hero.classList.add('is-in'); }); });
      if(reduce){ document.querySelectorAll<HTMLElement>('.reveal').forEach(function(e){e.classList.add('is-in');}); }
      // collect reveal targets
      var groups = [
        '.tpl-hero-visual__head > *',
        '.tpl-list-defs__head, .tpl-list-defs__col',
        '.tpl-feat-head, .tpl-feat-rows__item',
        '.hn-menu-extra > h3, .hn-menu-extra > p, .hn-menu-extra .lp-row',
        '.tpl-list-tags__head, .tpl-list-tags__row',
        '.tpl-list-thumbs > h2, .tpl-list-thumbs__card',
        '#location h2, .hn-loc > *',
        '#faq h2, .hn-faq',
        '.lp-footer__cols > *, .lp-footer__legal'
      ];
      groups.forEach(function(sel){
        var els = Array.prototype.slice.call(document.querySelectorAll<HTMLElement>(sel));
        els.forEach(function(el,i){ el.classList.add('reveal'); el.style.setProperty('--d', (i%6)*80 + 'ms'); });
      });
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll<HTMLElement>('.reveal').forEach(function(e){ io.observe(e); });

      // floating bar: hide near the very top, show after scrolling a bit
      var fl = document.querySelector<HTMLElement>('.hn-floating');
      if(fl){
        var upd = function(){ fl.classList.toggle('is-hidden', window.scrollY < 120); };
        upd(); window.addEventListener('scroll', upd, { passive:true });
      }
    })();
  }, []);
  return null;
}
