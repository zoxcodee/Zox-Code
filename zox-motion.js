/* Zox Code • movimento e microinterações (GSAP + ScrollTrigger, vanilla JS)
   Regra: se algo falhar aqui, o site continua 100% utilizável. Nada é escondido sem o GSAP carregado. */
(function () {
  'use strict';
  var d = document;

  /* ---- Acessibilidade e estados (não dependem do GSAP) ---- */
  function a11y() {
    var main = d.getElementById('inicio');
    if (main && !d.querySelector('.zx-skip')) {
      var s = d.createElement('a');
      s.className = 'zx-skip'; s.href = '#inicio'; s.textContent = 'Ir para o conteúdo';
      d.body.insertBefore(s, d.body.firstChild);
    }
    // FAQ: vira botão de verdade para teclado e leitor de tela
    d.querySelectorAll('.faq-item').forEach(function (item) {
      var h = item.querySelector('.faq-header');
      if (!h) return;
      h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0');
      var sync = function () { h.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false'); };
      sync();
      new MutationObserver(sync).observe(item, { attributes: true, attributeFilter: ['class'] });
      h.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); h.click(); }
      });
    });
  }

  /* ---- Navbar: sombra ao rolar ---- */
  function navState() {
    var nav = d.querySelector('.navbar');
    if (!nav) return;
    var on = function () { nav.classList.toggle('is-stuck', window.scrollY > 8); };
    on(); window.addEventListener('scroll', on, { passive: true });
  }

  function motion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ duration: 0.6, ease: 'power2.out' });
    var mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', function () {
      /* 1) Progresso de leitura */
      var bar = d.createElement('div'); bar.id = 'zx-progress'; d.body.appendChild(bar);
      var setX = gsap.quickSetter(bar, 'scaleX');
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) { setX(s.progress); } });

      /* 2) Único momento orquestrado: entrada do hero */
      if (d.querySelector('.hero')) {
        gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top 80%', once: true } })
          .from('.hero h1', { y: 24, autoAlpha: 0, duration: 0.7 })
          .from('.hero > p', { y: 16, autoAlpha: 0 }, '-=0.4')
          .from('.hero-stats .stat', { y: 12, autoAlpha: 0, stagger: 0.08 }, '-=0.3')
          .from('.hero-buttons > *', { y: 12, autoAlpha: 0, stagger: 0.08, clearProps: 'all' }, '-=0.3');

        /* números dos indicadores contam uma vez (ignora "24/7") */
        d.querySelectorAll('.stat-number').forEach(function (el) {
          var t = el.textContent.trim(), m = t.match(/^(\d+)([^\d/]*)$/);
          if (!m) return;
          var end = +m[1], suf = m[2], o = { v: 0 };
          ScrollTrigger.create({
            trigger: el, start: 'top 90%', once: true,
            onEnter: function () {
              gsap.to(o, { v: end, duration: 1.2, ease: 'power1.out',
                onUpdate: function () { el.textContent = Math.round(o.v) + suf; },
                onComplete: function () { el.textContent = t; } });
            }
          });
        });
      }

      /* 3) Revelação discreta dos cards (fora das abas da loja, que usam [hidden]) */
      var sel = '.inicio-servicos .service-card,.inicio-servicos .feature-item,.how-it-works .step,#contato .contact-box,#portfolio .pf-proj li';
      var items = gsap.utils.toArray(sel);
      if (items.length) {
        gsap.set(items, { autoAlpha: 0, y: 20 });
        var show = function (batch) { gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.07, overwrite: true, clearProps: 'transform,opacity,visibility' }); };
        ScrollTrigger.batch(items, { start: 'top 90%', once: true, onEnter: show });
        // rede de segurança: o que já está acima/na tela e continuou oculto aparece
        setTimeout(function () {
          var late = items.filter(function (e) { return getComputedStyle(e).visibility === 'hidden' && e.getBoundingClientRect().top < innerHeight; });
          if (late.length) show(late);
        }, 3000);
      }

      /* 4) Microinteração: ícone do tema gira ao trocar */
      var tt = d.querySelector('.theme-toggle');
      if (tt) tt.addEventListener('click', function () {
        gsap.fromTo('#theme-icon', { rotation: -90, scale: 0.6 }, { rotation: 0, scale: 1, duration: 0.35, ease: 'back.out(2)', clearProps: 'all' });
      });

      /* 5) Microinteração: painel da loja aparece ao trocar de aba */
      d.querySelectorAll('.shop-tab').forEach(function (b) {
        b.addEventListener('click', function () {
          setTimeout(function () {
            var vis = gsap.utils.toArray('.shop-panel').filter(function (p) { return !p.hidden; });
            if (vis.length) gsap.fromTo(vis, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.3, clearProps: 'all' });
          }, 30);
        });
      });
    });

    // a intro em scroll altera a altura da página: recalcula as posições
    var rf = function () { ScrollTrigger.refresh(); };
    window.addEventListener('load', function () { rf(); setTimeout(rf, 800); });
  }

  function start() { try { a11y(); navState(); motion(); } catch (e) { /* o site segue funcionando sem a camada de movimento */ } }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
