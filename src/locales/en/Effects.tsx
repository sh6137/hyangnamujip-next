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
      var cb = document.getElementById('hn-copy-btn');
      if(cb){
        cb.addEventListener('click',function(){
          var t = document.getElementById('hn-addr').textContent;
          var done = function(ok){ cb.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(function(){ cb.textContent='Copy'; }, 2000); };
          try{ navigator.clipboard.writeText(t).then(function(){done(true);}, function(){done(false);}); }catch(e){ done(false); }
        });
      }
      if(!('IntersectionObserver' in window)) return;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.body.classList.add('js-reveal');
      var hero = document.querySelector<HTMLElement>('.hero-media');
      if(hero) requestAnimationFrame(function(){ requestAnimationFrame(function(){ hero.classList.add('is-in'); }); });
      var groups = [
        '.tpl-hero-visual__head > *',
        '.tpl-list-defs__head, .tpl-list-defs__col',
        '.tpl-sum-split__head, .tpl-sum-split__acc, .tpl-sum-split__media',
        '.tpl-feat-head, .tpl-feat-rows__item',
        '.hn-menu-extra > h3, .hn-menu-extra > p, .hn-menu-extra .lp-row',
        '.hn-sides > h3, .hn-sides > p, .hn-sides__photo, .hn-sauce, .hn-side',
        '.tpl-list-tags__head, .tpl-list-tags__row',
        '.tpl-list-thumbs > .lp-container > h2, .tpl-list-thumbs__card',
        '.hn-svc__head > *',
        '#location h2, .hn-loc > *',
        '#faq h2, .hn-faq'
      ];
      groups.forEach(function(sel){
        var els = Array.prototype.slice.call(document.querySelectorAll<HTMLElement>(sel));
        els.forEach(function(el,i){ el.classList.add('reveal'); el.style.setProperty('--d', (i%6)*80 + 'ms'); });
      });
      if(reduce){ document.querySelectorAll<HTMLElement>('.reveal').forEach(function(e){e.classList.add('is-in');}); }
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
      document.querySelectorAll<HTMLElement>('.reveal').forEach(function(e){ io.observe(e); });
      // Drone show section: spread on desktop, centered swipe carousel below 1024px
      var svc = document.querySelector<HTMLElement>('.hn-svc');
      if(svc){
        document.body.classList.add('js-svc');
        var track = svc.querySelector<HTMLElement>('.hn-svc__track');
        var slides = Array.prototype.slice.call(svc.querySelectorAll<HTMLElement>('.hn-svc__slide'));
        var mqDesk = window.matchMedia('(min-width:1024px)');
        slides.forEach(function(s,i){ s.style.setProperty('--sd', (Math.abs(i-2)*60) + 'ms'); });
        svc.querySelectorAll<HTMLElement>('.hn-spot__body').forEach(function(el,i){ el.style.setProperty('--cd', (700 + Math.abs(i-2)*90) + 'ms'); });
        var setActive = function(){
          if(mqDesk.matches){ slides.forEach(function(s){ s.classList.remove('is-active'); }); return; }
          var mid = track.getBoundingClientRect().left + track.clientWidth/2, best = null, bd = 1e9;
          slides.forEach(function(s){ var r = s.getBoundingClientRect(); var d = Math.abs(r.left + r.width/2 - mid); if(d < bd){ bd = d; best = s; } });
          slides.forEach(function(s){ s.classList.toggle('is-active', s === best); });
        };
        var centerOn = function(i){
          if(mqDesk.matches) return;
          var s = slides[i]; track.scrollLeft = s.offsetLeft - (track.clientWidth - s.offsetWidth)/2;
        };
        var ticking = false;
        track.addEventListener('scroll', function(){ if(ticking) return; ticking = true; requestAnimationFrame(function(){ ticking = false; setActive(); }); }, { passive:true });
        var onMq = function(){ centerOn(0); setActive(); };
        if(mqDesk.addEventListener) mqDesk.addEventListener('change', onMq); else mqDesk.addListener(onMq);
        centerOn(0); setActive();
        var svcIo = new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            if(en.isIntersecting){
              svc.classList.add('is-in');
              setTimeout(function(){ svc.classList.add('is-spread'); }, reduce ? 0 : 250);
              svcIo.disconnect();
            }
          });
        }, { threshold: 0.25 });
        svcIo.observe(svc.querySelector<HTMLElement>('.hn-svc__stage'));
      }
      var fl = document.querySelector<HTMLElement>('.hn-floating');
      if(fl){
        var upd = function(){ fl.classList.toggle('is-hidden', window.scrollY < 120); };
        upd(); window.addEventListener('scroll', upd, { passive:true });
      }
    })();


    (function(){
      // Autoplay safety net: some browsers (iOS Low Power Mode, data saver, or a missing muted attribute)
      // block autoplay and show a play button. Force muted, try again, and retry on the first user touch or scroll.
      var vids=[].slice.call(document.querySelectorAll("video[autoplay]"));
      function kick(){vids.forEach(function(v){v.muted=true;v.defaultMuted=true;v.setAttribute("muted","");v.playsInline=true;
        if(v.paused){var r=v.play();if(r&&r.catch)r.catch(function(){});}});}
      kick();
      document.addEventListener("visibilitychange",function(){if(!document.hidden)kick();});
      ["touchstart","pointerdown","scroll","keydown"].forEach(function(e){window.addEventListener(e,kick,{passive:true});});
      if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;vids.forEach(function(v){if(v===x.target&&v.paused){var r=v.play();if(r&&r.catch)r.catch(function(){});}});});});vids.forEach(function(v){io.observe(v);});}
    })();
  }, []);
  return null;
}
