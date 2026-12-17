/* Zox Code • Natal 3D (Three.js puro, carregado sob demanda)
   Pinheiro low-poly com enfeites, presentes, bolas flutuantes e neve — só no hero.
   Não carrega em: movimento reduzido, economia de dados, sem WebGL. Pausa fora da tela. */
(function () {
  'use strict';
  var d = document, hero = d.querySelector('.hero');
  if (!hero) return;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sv = navigator.connection && navigator.connection.saveData;
  if (rm || sv) return;
  try { var c0 = d.createElement('canvas'); if (!(c0.getContext('webgl2') || c0.getContext('webgl'))) return; } catch (e) { return; }

  var started = false;
  function load() {
    if (started) return; started = true;
    var s = d.createElement('script'); s.src = './vendor/three.min.js'; s.onload = build; d.head.appendChild(s);
  }
  // só baixa o Three.js quando o hero se aproxima da tela
  if ('IntersectionObserver' in window) {
    var io0 = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io0.disconnect(); load(); } }, { rootMargin: '300px' });
    io0.observe(hero);
  } else load();

  function build() {
    var T = window.THREE; if (!T) return;
    var cv = d.createElement('canvas'); cv.id = 'zx-natal-cv'; cv.setAttribute('aria-hidden', 'true'); hero.insertBefore(cv, hero.firstChild);
    var ren = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'low-power' });
    var small = innerWidth < 700;
    ren.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.25 : 1.75));
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 60); cam.position.z = 10;
    scene.add(new T.HemisphereLight(0xfff1e0, 0x1a2a20, 1.0));
    var key = new T.DirectionalLight(0xffffff, 1.4); key.position.set(3, 5, 6); scene.add(key);
    var warm = new T.PointLight(0xffb347, 2.2, 14); warm.position.set(-3, 1, 4); scene.add(warm);

    var RED = 0xd42426, GREEN = 0x165b33, GOLD = 0xf0b429, WHITE = 0xf4f1ea;
    var mat = function (col, m, r) { return new T.MeshStandardMaterial({ color: col, metalness: m, roughness: r }); };
    var rig = new T.Group(); scene.add(rig);

    /* --- Pinheiro (o momento memorável) --- */
    var tree = new T.Group(), g = mat(GREEN, .1, .7);
    [[1.5, 1.7, 0], [1.2, 1.5, 1.05], [.85, 1.3, 2.0]].forEach(function (c) {
      var m = new T.Mesh(new T.ConeGeometry(c[0], c[1], 7), g); m.position.y = c[2] + .85; tree.add(m);
    });
    var trunk = new T.Mesh(new T.CylinderGeometry(.22, .28, .6, 8), mat(0x4a2c17, 0, .9)); trunk.position.y = -.1; tree.add(trunk);
    var star = new T.Mesh(new T.OctahedronGeometry(.28, 0), new T.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: .9, metalness: .6, roughness: .3 }));
    star.position.y = 3.5; tree.add(star);
    var bulbs = [];
    for (var i = 0; i < 16; i++) {
      var a = i * 2.4, y = .5 + (i / 16) * 2.4, rad = 1.35 - (y - .5) * .42;
      var b = new T.Mesh(new T.SphereGeometry(.09, 10, 10), new T.MeshStandardMaterial({ color: i % 2 ? RED : GOLD, emissive: i % 2 ? RED : GOLD, emissiveIntensity: .7 }));
      b.position.set(Math.cos(a) * rad * .8, y, Math.sin(a) * rad * .8); b.userData.p = i; tree.add(b); bulbs.push(b);
    }
    tree.position.y = -1.9; rig.add(tree);

    /* --- Presentes ao pé da árvore --- */
    function gift(col, w, h, x, z, ry) {
      var gr = new T.Group();
      gr.add(new T.Mesh(new T.BoxGeometry(w, h, w), mat(col, .2, .5)));
      var rb = mat(GOLD, .7, .3);
      gr.add(new T.Mesh(new T.BoxGeometry(w + .02, h + .02, .12), rb));
      gr.add(new T.Mesh(new T.BoxGeometry(.12, h + .02, w + .02), rb));
      gr.position.set(x, -2.25 + h / 2, z); gr.rotation.y = ry; rig.add(gr); return gr;
    }
    var gifts = [gift(RED, .7, .55, -.9, .9, .4), gift(0x1f7a46, .55, .45, .85, 1.0, -.5)];

    /* --- Bolas flutuantes (enfeites soltos) --- */
    var balls = [];
    [[RED, -1.5, 1.6, .3], [GOLD, 2.0, -.7, .3], [WHITE, 2.1, 1.7, .24], [RED, -1.45, -1.0, .24]].forEach(function (b, i) {
      var m = new T.Mesh(new T.SphereGeometry(b[3], 24, 24), mat(b[0], .75, .22));
      var cap = new T.Mesh(new T.CylinderGeometry(.06, .06, .12, 8), mat(GOLD, .9, .2)); cap.position.y = b[3] + .05; m.add(cap);
      m.position.set(b[1], b[2], -.6 - i * .2); m.userData = { y: b[2], p: i * 1.3 }; rig.add(m); balls.push(m);
    });

    /* --- Neve --- */
    var N = small ? 90 : 180, pos = new Float32Array(N * 3), spd = [];
    for (var k = 0; k < N; k++) { pos[k * 3] = (Math.random() - .5) * 18; pos[k * 3 + 1] = (Math.random() - .5) * 9; pos[k * 3 + 2] = Math.random() * 8 - 4; spd.push(.25 + Math.random() * .45); }
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(pos, 3));
    var snow = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: .07, transparent: true, opacity: .85, depthWrite: false })); scene.add(snow);

    /* --- Layout responsivo --- */
    function layout() {
      var w = hero.clientWidth, h = hero.clientHeight; ren.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix();
      var hw = Math.tan(20 * Math.PI / 180) * 10 * cam.aspect;
      var wide = cam.aspect > 1.15;
      if (wide) {
        /* desktop: árvore no canto direito, inteira na tela e longe do texto central */
        var sc = Math.max(.6, Math.min(1, h / 620));
        rig.scale.setScalar(sc); rig.position.x = hw * .70; rig.position.y = -.1;
      } else {
        /* celular: árvore centralizada, pequena, como detalhe de fundo (sem cortar nas bordas) */
        rig.scale.setScalar(Math.max(.4, Math.min(.62, hw * .26))); rig.position.x = 0; rig.position.y = -.5;
      }
      balls.forEach(function (b) { b.visible = wide; });
    }
    layout(); addEventListener('resize', layout);
    cv.classList.add('on');

    /* --- Interação sutil: parallax do mouse + giro com o scroll --- */
    var mx = 0, my = 0;
    addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

    var run = true, t0 = performance.now(), last = t0;
    new IntersectionObserver(function (e) { run = e[0].isIntersecting && !d.hidden; if (run) { last = performance.now(); loop(); } }).observe(hero);
    d.addEventListener('visibilitychange', function () { run = !d.hidden; if (run) { last = performance.now(); loop(); } });

    function loop() {
      if (!run) return; requestAnimationFrame(loop);
      var now = performance.now(), dt = Math.min((now - last) / 1000, .05), t = (now - t0) / 1000; last = now;
      tree.rotation.y += dt * .35 + (scrollY / 8000) * dt;
      star.rotation.y += dt * 1.2; star.scale.setScalar(1 + Math.sin(t * 2) * .08);
      bulbs.forEach(function (b) { b.material.emissiveIntensity = .55 + Math.sin(t * 2.2 + b.userData.p) * .35; });
      balls.forEach(function (b) { b.position.y = b.userData.y + Math.sin(t * .8 + b.userData.p) * .22; b.rotation.y += dt * .4; });
      var p = snow.geometry.attributes.position;
      for (var j = 0; j < N; j++) {
        p.array[j * 3 + 1] -= spd[j] * dt; p.array[j * 3] += Math.sin(t + j) * dt * .08;
        if (p.array[j * 3 + 1] < -4.6) p.array[j * 3 + 1] = 4.6;
      }
      p.needsUpdate = true;
      rig.rotation.y += ((mx * .25) - rig.rotation.y) * .04; rig.rotation.x += ((my * .12) - rig.rotation.x) * .04;
      ren.render(scene, cam);
    }
    loop();
  }
})();
