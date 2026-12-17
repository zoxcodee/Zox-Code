/* Zox Code • Vidro líquido 3D — reação ao toque/mouse (inclinação, brilho que segue o dedo) e lente da navegação.
   Sem dependências. Funciona em celular (toque) e PC (mouse). Respeita "reduzir movimento". */
(function () {
  'use strict';
  if (window.__zg) return; window.__zg = 1;
  var SEL = '.btn-primary,.btn-secondary,.plan-cta,.contact-link,.custom-site-cta,.partnership-btn,.zc-bt,.rv-bt,.zd-bt .zd-p,.btn.p,.pf-dbtn[data-act=demo],.zc-go,.shop-tab.on,.tab.on,.discord-btn,.zc-fab,.zs-fab,.social-btn,.server-clone-cta,.zx-b,.btn.dng,.shop-tab,.hero-cats a,.zc-bt.ghost,.pf-dbtn,.zxpv-x,.rv-x,.zc-x,.theme-toggle,.zx-burger,.zx-top,.btn,.tab,.zc-ib,.zc-chip,.zc-mc,.zc-q button,label.btn,.zc-nb,.zx-b.zx-ghost,.btn.on,.zc-mc.on,.rv-open,.btn.no,.zc-pl,.zc-sp,.zc-trb,.nav-center a,.zx-mm a';
  var FLAT = '.nav-center a,.zx-mm a';
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var cur = null, down = false, raf = 0, lx = 0, ly = 0;

  function tgt(n) { return n && n.closest ? n.closest(SEL) : null; }
  function off(el) { if (!el) return; el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); }
  function put(el, x, y) {
    var r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    var px = x - r.left, py = y - r.top;
    el.style.setProperty('--mx', px.toFixed(1) + 'px');
    el.style.setProperty('--my', py.toFixed(1) + 'px');
    if (mq.matches || el.disabled || el.matches(FLAT)) return;
    var nx = px / r.width - .5, ny = py / r.height - .5;
    var ky = r.width > 240 ? 6 : r.width > 110 ? 10 : 15;   // botão largo inclina menos
    var kx = r.height > 70 ? 6 : 12;
    el.style.setProperty('--ry', (nx * ky * 2).toFixed(2) + 'deg');
    el.style.setProperty('--rx', (-ny * kx * 2).toFixed(2) + 'deg');
  }
  function frame() { raf = 0; if (cur) put(cur, lx, ly); }

  document.addEventListener('pointerover', function (e) {
    var t = tgt(e.target);
    if (t !== cur) { off(cur); cur = t; }
    if (t && e.pointerType === 'mouse') put(t, e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener('pointermove', function (e) {
    if (!cur || (e.pointerType !== 'mouse' && !down)) return;
    lx = e.clientX; ly = e.clientY; if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  document.addEventListener('pointerdown', function (e) {
    var t = tgt(e.target); if (!t) return;
    down = true; if (t !== cur) { off(cur); cur = t; }
    put(t, e.clientX, e.clientY);                // no celular: o botão "afunda" do lado onde o dedo tocou
  }, { passive: true });
  function up(e) {
    down = false;
    if (cur && e.pointerType !== 'mouse') { off(cur); cur = null; }
    else if (cur) put(cur, e.clientX, e.clientY);
  }
  document.addEventListener('pointerup', up, { passive: true });
  document.addEventListener('pointercancel', function () { down = false; off(cur); cur = null; }, { passive: true });
  document.addEventListener('pointerout', function (e) {
    if (cur && e.pointerType === 'mouse' && !cur.contains(e.relatedTarget)) { off(cur); cur = null; }
  }, { passive: true });
  window.addEventListener('blur', function () { down = false; off(cur); cur = null; });
  document.addEventListener('touchstart', function () {}, { passive: true });   // liga o :active no iOS

  /* lente de vidro da navegação: desliza até a categoria ativa */
  function lens() {
    var nc = document.querySelector('.nav-center'); if (!nc || nc.querySelector('.zg-lens')) return;
    var l = document.createElement('i'); l.className = 'zg-lens zg-first'; l.setAttribute('aria-hidden', 'true');
    nc.insertBefore(l, nc.firstChild);
    var first = true;
    function upd() {
      var a = nc.querySelector('a.on');
      if (!a || !a.offsetWidth) { l.style.opacity = 0; return; }
      l.style.setProperty('--lx', a.offsetLeft + 'px');
      l.style.setProperty('--lw', a.offsetWidth + 'px');
      l.style.opacity = 1;
      if (first) { first = false; requestAnimationFrame(function () { requestAnimationFrame(function () { l.classList.remove('zg-first'); }); }); }
    }
    new MutationObserver(upd).observe(nc, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', upd);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(upd);
    upd(); setTimeout(upd, 300); setTimeout(upd, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lens); else lens();
})();
