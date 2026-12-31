/* ZOX CODE — Conta do cliente: e-mail/senha, Google, passkey (Face ID) e recuperação por código */
(function () {
'use strict';
var URL_ = 'https://kgsjuosvkgkpbiioovyt.supabase.co';
var KEY = 'sb_publishable_9mgod_MZQ3QNGDs6d6RErg_ahL_xSqj';
if (!window.supabase) return;
var framed = window.top !== window;
var sb = window.supabase.createClient(URL_, KEY, { auth: {
  storageKey: 'zox_cliente', flowType: 'pkce', experimental: { passkey: true } } });

var user = null, email = '', timer = null;
var cfg = fetch(URL_ + '/auth/v1/settings', { headers: { apikey: KEY } })
  .then(function (r) { return r.json(); }).catch(function () { return {}; });
function rec(v) { try { if (v === undefined) return sessionStorage.getItem('zox_rec'); v ? sessionStorage.setItem('zox_rec', '1') : sessionStorage.removeItem('zox_rec'); } catch (e) {} }

var css = document.createElement('style');
css.textContent = '#zc{box-sizing:border-box;position:fixed;inset:0;margin:auto;height:fit-content;max-height:calc(100dvh - 28px);overflow:auto;box-shadow:0 30px 80px rgba(0,0,0,.55);text-align:center;border:1px solid rgba(128,128,128,.25);border-radius:24px;padding:32px 30px 26px;width:min(400px,calc(100vw - 28px));background:var(--bg-primary,#fff);color:var(--text-primary,#111);font:inherit}'
+ '#zc::backdrop{background:rgba(0,0,0,.65);backdrop-filter:blur(4px)}#zc h2{margin:0 0 6px;font-size:1.5rem}#zc .av{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(145deg,#3b8bff,#0052cc);color:#fff}#zc p:empty{display:none}#zc .av img,#zc-btn img{width:100%;height:100%;border-radius:50%;object-fit:cover}#zc .av{overflow:hidden;width:84px;height:84px}#zc .b.danger{color:#ef4444;border-color:#ef444466}#zc-btn img{width:30px;height:30px}#zc-float{position:fixed;top:10px;right:10px}#zc form{margin-top:18px}#zc p{margin:0 0 12px;font-size:.88rem;opacity:.75}'
+ '#zc input{box-sizing:border-box;width:100%;margin:0 0 10px;padding:12px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font-size:16px}'
+ '#zc button{font:inherit;cursor:pointer}#zc .b{width:100%;margin-top:8px;padding:12px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font-weight:600}'
+ '#zc .p{background:#0066ff;border-color:#0066ff;color:#fff}#zc .l{border:0;background:none;color:#3b8bff;padding:10px 0 0;font-size:.88rem;display:block;margin:auto}'
+ '#zc .x{position:absolute;top:10px;right:14px;border:0;background:none;color:inherit;font-size:1.2rem}#zc .m{min-height:1.2em;margin:10px 0 0;text-align:center;color:#ef4444;opacity:1}#zc .m.ok{color:#16a34a}'
+ '#zc-btn{order:99;display:inline-grid;place-items:center;flex:none;cursor:pointer}#zc-btn.on{color:#3b8bff}';
css.textContent += '.top #zc-btn{width:36px;height:36px;flex:none;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;padding:0}';
css.textContent += 'html body #zc-btn#zc-btn.foto{width:44px!important;height:44px!important;min-width:44px;padding:0!important;border-radius:50%!important;border:2px solid #3b8bff!important;background:#0066ff!important;overflow:hidden;color:#fff!important;font-weight:700;font-size:1.1rem}html body #zc-btn#zc-btn.foto img{width:100%!important;height:100%!important;border-radius:50%;object-fit:cover;display:block}';
document.head.appendChild(css);

var ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>';
var dlg = document.createElement('dialog'); dlg.id = 'zc'; document.body.appendChild(dlg);
var btn = document.createElement('button'); btn.id = 'zc-btn'; btn.type = 'button'; btn.className = 'theme-toggle'; btn.innerHTML = ICON;
function label(t) { btn.title = t; btn.setAttribute('aria-label', t); }
label('Entrar');
var nav = document.querySelector('.nav-right') || document.querySelector('.top');
if (nav) nav.appendChild(btn); else if (!framed) { btn.id = 'zc-btn'; document.body.appendChild(btn); }
btn.onclick = function () {
  if (user && !rec() && !framed) { if (!window.zoxPerfil) location.href = 'perfil.html'; return; }
  open(rec() ? 'nova' : user ? 'conta' : 'login');
};

function inp(id, type, ph, ac, extra) { return '<input id="' + id + '" type="' + type + '" placeholder="' + ph + '" aria-label="' + ph + '" autocomplete="' + ac + '" ' + (extra || '') + ' required>'; }
var MAIL = inp('e', 'email', 'Seu e-mail', 'username webauthn');
var CODE = inp('c', 'text', 'Código recebido no e-mail', 'one-time-code', 'inputmode="numeric" maxlength="10"');
var NEW = inp('s', 'password', 'Nova senha (mín. 8)', 'new-password', 'minlength="8"') + inp('s2', 'password', 'Repita a senha', 'new-password', 'minlength="8"');
function main(t) { return '<button class="b p" type="submit">' + t + '</button>'; }
function link(go, t) { return '<button type="button" class="l" data-go="' + go + '">' + t + '</button>'; }
var SOCIAL = '<button type="button" class="b" data-o="google">Continuar com Google</button>';

var NICK = inp('n', 'text', 'Nome de usuário', 'nickname', 'minlength="2" maxlength="30"');
var V = {
  login: ['Entrar', '', MAIL + inp('s', 'password', 'Senha', 'current-password') + main('Entrar') + SOCIAL
    + '<button type="button" class="b" data-pk>Entrar com biometria</button>' + link('esqueci', 'Esqueci minha senha') + link('criar', 'Criar uma conta')],
  criar: ['Criar conta', '', NICK + MAIL + NEW + main('Criar conta') + SOCIAL + link('login', 'Já tenho conta')],
  confirmar: ['Confirme seu e-mail', 'Digite o código que enviamos.', CODE + main('Confirmar') + link('reenviar', 'Reenviar código') + link('login', 'Voltar')],
  esqueci: ['Recuperar senha', 'Enviaremos um código para o seu e-mail.', MAIL + main('Enviar código') + link('login', 'Voltar')],
  codigo: ['Digite o código', 'Se o e-mail tiver conta, o código chegará em instantes.', CODE + main('Verificar código') + link('reenviar', 'Reenviar código') + link('login', 'Voltar')],
  nova: ['Criar nova senha', 'Escolha sua nova senha.', NEW + main('Salvar nova senha')],
  ok: ['Login realizado!', '', '<button type="button" class="b p" data-fechar>Continuar</button>'],
  conta: ['Minha conta', '', NICK + main('Salvar nome')
    + '<input id="f" type="file" accept="image/png,image/jpeg,image/webp" hidden>'
    + '<button type="button" class="b" data-pic>Alterar foto</button><button type="button" class="b" data-nopic>Remover foto</button>'
    + '<button type="button" class="b" data-go="nova">Alterar senha</button><button type="button" class="b" data-reg>Ativar login por biometria</button>'
    + '<button type="button" class="b" data-out>Sair</button><button type="button" class="b danger" data-go="apagar">Apagar conta</button>'],
  apagarcodigo: ['Apagar conta', 'Digite o código que enviamos ao seu e-mail. Isso é permanente.', CODE
    + '<button class="b danger" type="submit">Apagar minha conta</button><button type="button" class="l" data-cancel>Cancelar</button>'],
  apagar: ['Apagar conta', 'Isso é permanente. Digite sua senha para confirmar.', inp('k', 'password', 'Sua senha', 'current-password')
    + '<button class="b danger" type="submit">Apagar minha conta</button><button type="button" class="b" data-delmail>Confirmar por e-mail</button>' + '<button type="button" class="l" data-cancel>Cancelar</button>']
};
var view = 'login';
function meta() { return (user && user.user_metadata) || {}; }
function nick() { var m = meta(); return String(m.apelido || m.full_name || (user && user.email ? user.email.split('@')[0] : '')).slice(0, 30); }
function photo() { var m = meta(), u = m.foto === undefined ? m.avatar_url : m.foto; return /^https:\/\//.test(u || '') ? u : ''; }
function paintPhoto(el) {
  if (!el) return;
  if (!photo()) { el.innerHTML = ICON; return; }
  var i = new Image(); i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = function () { el.innerHTML = ICON; }; i.src = photo();
  el.innerHTML = ''; el.appendChild(i);
}
function paintReview() {
  var n = document.getElementById('rvN'); if (!n) return;
  if (user) { n.value = nick(); n.readOnly = true; n.dataset.zc = '1'; }
  else if (n.dataset.zc) { n.value = ''; n.readOnly = false; delete n.dataset.zc; }
}
/* recorta a foto em quadrado 256px, envia e salva no perfil */
function sendPhoto(file) {
  if (file.size > 8 * 1024 * 1024) return msg('A imagem passa de 8 MB.');
  var path = user.id + '/foto.jpg';
  run(createImageBitmap(file).then(function (im) {
    var c = document.createElement('canvas'), l = Math.min(im.width, im.height); c.width = c.height = 256;
    c.getContext('2d').drawImage(im, (im.width - l) / 2, (im.height - l) / 2, l, l, 0, 0, 256, 256);
    return new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.85); });
  }).then(function (blob) {
    return sb.storage.from('avatars').upload(path, blob, { upsert: true, contentType: 'image/jpeg' });
  }).then(function (r) {
    if (r.error) throw r.error;
    return sb.auth.updateUser({ data: { foto: sb.storage.from('avatars').getPublicUrl(path).data.publicUrl + '?v=' + Date.now() } });
  }), function () { done('Foto atualizada!'); });
}

function open(v) {
  view = v;
  dlg.innerHTML = '<button type="button" class="x" aria-label="Fechar">✕</button><div class="av">' + ICON + '</div><h2>' + V[v][0] + '</h2><p></p><form>' + V[v][2] + '</form><p class="m" role="alert"></p>';
  dlg.querySelector('p').textContent = v === 'conta' && user ? user.email : V[v][1];
  if (v === 'nova' && user && !rec()) {
    var f = dlg.querySelector('form');
    f.insertAdjacentHTML('afterbegin', inp('atual', 'password', 'Senha atual', 'current-password'));
    f.insertAdjacentHTML('beforeend', link('esqueci', 'Esqueci minha senha'));
  }
  if (user && (v === 'esqueci' || v === 'codigo')) {  /* já logado: usa o e-mail da conta e volta para a troca */
    email = user.email;
    var volta = dlg.querySelector('[data-go="login"]'); if (volta) volta.dataset.go = 'nova';
  }
  var e = dlg.querySelector('#e'); if (e) { e.value = email; e.readOnly = !!user; }
  if (v === 'conta') { dlg.querySelector('#n').value = nick(); paintPhoto(dlg.querySelector('.av'));
    dlg.querySelector('#f').onchange = function () { if (this.files[0]) sendPhoto(this.files[0]); }; }
  if (!dlg.open) dlg.showModal();
}
function msg(t, ok) { var m = dlg.querySelector('.m'); if (m) { m.textContent = t; m.className = ok ? 'm ok' : 'm'; } }
function close() {
  if (rec()) { rec(false); sb.auth.signOut({ scope: 'local' }); }  /* saiu sem trocar a senha */
  dlg.close();
}
function pt(err) {
  var c = err.code || '', m = err.message || '';
  if (c === 'nao_disponivel') return 'Login com Google ainda não foi ativado.';
  if (c === 'demora' || c === 'request_timeout') return 'O envio do e-mail demorou demais. Tente de novo mais tarde.';
  if (c === 'invalid_credentials') return 'E-mail ou senha incorretos.';
  if (c === 'otp_expired') return 'Código errado ou vencido.';
  if (c === 'weak_password') return 'Senha fraca. Use letras e números.';
  if (c === 'same_password') return 'Use uma senha diferente da atual.';
  if (c === 'passkey_disabled') return 'O login por biometria ainda não foi ativado no sistema.';
  if (c === 'webauthn_credential_exists') return 'Este aparelho já está cadastrado.';
  if (/rate_limit/.test(c)) return 'Muitas tentativas. Aguarde um pouco.';
  if (/abort|cancel|not allowed|timed out/i.test(m + err.name)) return 'Operação cancelada.';
  if (c === 'nome_em_uso') return 'Esse nome de usuário já está em uso. Escolha outro.';
  if (c === 'codigo_vencido') return 'O código venceu. Cancele e peça outro.';
  if (c === 'senha_errada') return 'Senha incorreta.';
  if (c === 'sem_senha') return 'Sua conta não tem senha (login pelo Google). Use "Confirmar por e-mail".';
  if (c === 'admin') return 'A conta de administrador não pode ser apagada.';
  if (c === 'webauthn_credential_not_found') return 'Entre com a senha e toque em "Ativar login por biometria" primeiro.';
  return 'Não foi possível concluir (' + (c || err.name || 'erro') + '). Tente novamente.';
}
/* aparelho já vinculado não é erro */
function jaVinculado(r) {
  var e = r && r.error;
  return e && /PREVIOUSLY_REGISTERED|credential_exists/.test(e.code || '') ? { data: 'ja' } : r;
}
function run(p, ok) {
  msg('Aguarde...', true);
  var all = dlg.querySelectorAll('form button'); all.forEach(function (b) { b.disabled = true; });
  var limit = new Promise(function (_, no) { setTimeout(function () { no({ code: 'demora' }); }, 25000); });
  return Promise.race([Promise.resolve(p), limit]).then(function (r) {
    if (r && r.error) throw r.error;
    msg(''); if (ok) ok(r && r.data);
  }).catch(function (e) { msg(pt(e)); })
    .then(function () { all.forEach(function (b) { b.disabled = false; }); });
}
function livre(n) {
  return sb.rpc('username_free', { nome: n }).then(function (r) { if (r.data === false) throw { code: 'nome_em_uso' }; });
}
function done(t) {
  var entrou = /entrou|criada|confirmada/.test(t);
  if (window.zoxPerfil) window.zoxPerfil(t);
  if (entrou) return saudar(t);
  if (window.zoxPerfil) return dlg.close();
  if (view === 'conta') { open('conta'); return msg(t, true); }
  saudar(t);
}
function saudar(t) {
  open('ok');
  var entrou = /entrou|criada|confirmada/.test(t);
  dlg.querySelector('h2').textContent = entrou ? 'Login realizado!' : t;
  dlg.querySelector('p').textContent = entrou ? 'Bem-vindo(a), ' + nick() + '. Você está conectado.' : 'Tudo certo com a sua conta.';
  paintPhoto(dlg.querySelector('.av'));
}

function resend() {
  if (timer) return msg('Aguarde 1 minuto para reenviar.');
  timer = setTimeout(function () { timer = null; }, 60000);
  run(view === 'confirmar' ? sb.auth.resend({ type: 'signup', email: email }) : sb.auth.resetPasswordForEmail(email),
    function () { msg('Código reenviado.', true); });
}

dlg.addEventListener('close', function () { dlg.innerHTML = ''; });  /* evita ids repetidos na página */
dlg.addEventListener('cancel', function (ev) { ev.preventDefault(); close(); });
dlg.addEventListener('click', function (ev) {
  var t = ev.target.closest('button'); if (!t) return;
  if (t.classList.contains('x')) return close();
  if (t.hasAttribute('data-delmail')) return run(sb.auth.signInWithOtp({ email: user.email, options: { shouldCreateUser: false } }),
    function () { open('apagarcodigo'); });
  if (t.hasAttribute('data-fechar')) return close();
  if (t.hasAttribute('data-cancel')) return window.zoxPerfil ? close() : open('conta');
  var go = t.dataset.go;
  if (go === 'reenviar') return resend();
  if (go) { var e = dlg.querySelector('#e'); if (e) email = e.value.trim(); return open(go); }
  if (t.dataset.o) {
    return run(cfg.then(function (c) {
      if (c.external && !c.external.google) throw { code: 'nao_disponivel' };
      return sb.auth.signInWithOAuth({ provider: 'google', options: { skipBrowserRedirect: true,
        redirectTo: location.origin + (framed ? '/' : location.pathname) } }).then(function (r) {
        if (r.error) throw r.error;
        try { sessionStorage.setItem('zox_oauth', '1'); } catch (e) {}
        window.top.location.assign(r.data.url);  /* o Google não abre dentro da janela de suporte */
      });
    }));
  }
  if (t.hasAttribute('data-pic')) return dlg.querySelector('#f').click();
  if (t.hasAttribute('data-nopic')) return run(sb.storage.from('avatars').remove([user.id + '/foto.jpg']).then(function () {
    return sb.auth.updateUser({ data: { foto: '' } }); }), function () { done('Foto removida.'); });
  if (t.hasAttribute('data-pk') || t.hasAttribute('data-reg')) {
    if (!window.PublicKeyCredential || /Instagram|FBAN|FBAV|Discord|; wv\)/.test(navigator.userAgent)) return msg('Abra o site no Safari ou no Chrome para usar a biometria.');
    return t.hasAttribute('data-pk')
      ? run(sb.auth.signInWithPasskey(), function () { done('Você entrou!'); })
      : run(sb.auth.registerPasskey().then(jaVinculado), function (d) { msg(d === 'ja' ? 'A biometria já está ativada neste aparelho.' : 'Login por biometria ativado!', true); });
  }
  if (t.hasAttribute('data-out')) return run(sb.auth.signOut({ scope: 'local' }), function () { dlg.close(); });
});

dlg.addEventListener('submit', function (ev) {
  ev.preventDefault();
  var val = function (id) { var el = dlg.querySelector('#' + id); return el ? el.value : ''; };
  if (dlg.querySelector('#e')) email = val('e').trim().toLowerCase();
  var s = val('s'), apelido = val('n').trim(), code = val('c').replace(/\D/g, '');
  if (dlg.querySelector('#s2') && s !== val('s2')) return msg('As senhas não são iguais.');
  if (dlg.querySelector('#n') && apelido.length < 2) return msg('Escolha um nome de usuário.');
  if (view === 'conta') run(livre(apelido).then(function () { return sb.auth.updateUser({ data: { apelido: apelido } }); }), function () { done('Nome salvo!'); });
  else if (view === 'apagar') {
    var uid = user.id;
    run(sb.rpc('delete_my_account', { senha: val('k') }).then(function (r) {
      if (r.error) throw r.error;
      if (r.data !== 'ok') throw { code: r.data };
      return sb.storage.from('avatars').remove([uid + '/foto.jpg']).then(function () { return sb.auth.signOut({ scope: 'local' }); });
    }), function () { dlg.close(); });
  }
  else if (view === 'apagarcodigo') {
    var id = user.id;
    run(sb.auth.verifyOtp({ email: user.email, token: code, type: 'email' }).then(function (r) {
      if (r.error) throw r.error;
      return sb.rpc('delete_my_account_code');
    }).then(function (r) {
      if (r.error) throw r.error;
      if (r.data !== 'ok') throw { code: r.data };
      return sb.storage.from('avatars').remove([id + '/foto.jpg']).then(function () { return sb.auth.signOut({ scope: 'local' }); });
    }), function () { dlg.close(); });
  }
  else if (view === 'login') run(sb.auth.signInWithPassword({ email: email, password: s }).then(function (r) {
    if (r.error && r.error.code === 'email_not_confirmed') { sb.auth.resend({ type: 'signup', email: email }); open('confirmar'); return {}; }
    if (!r.error) done('Você entrou!');
    return r;
  }));
  else if (view === 'criar') run(livre(apelido).then(function () { return sb.auth.signUp({ email: email, password: s, options: { data: { apelido: apelido } } }); }), function (d) {
    d.session ? done('Conta criada!') : open('confirmar');
  });
  else if (view === 'confirmar') run(sb.auth.verifyOtp({ email: email, token: code, type: 'email' }), function () { done('Conta confirmada!'); });
  else if (view === 'esqueci') run(sb.auth.resetPasswordForEmail(email), function () { open('codigo'); });
  else if (view === 'codigo') {
    rec(true);
    run(sb.auth.verifyOtp({ email: email, token: code, type: 'recovery' }).then(function (r) { if (r.error) rec(false); return r; }),
      function () { open('nova'); });
  }
  else if (view === 'nova') {
    var atual = dlg.querySelector('#atual') ? val('atual') : '';
    var troca = !atual ? sb.auth.updateUser({ password: s })
      : sb.auth.signInWithPassword({ email: user.email, password: atual }).then(function (r) {  /* confere a senha atual */
          if (r.error) throw r.error.code === 'invalid_credentials' ? { code: 'senha_errada' } : r.error;
          return sb.auth.updateUser({ password: s, current_password: atual });
        });
    run(troca, function () { rec(false); done('Senha alterada!'); });
  }
});

sb.auth.onAuthStateChange(function (ev, session) {
  user = session ? session.user : null;
  label(user ? nick() : 'Entrar'); btn.classList.toggle('on', !!user);
  paintPhoto(btn); btn.classList.toggle('foto', !!user);
  if (user && !photo()) btn.textContent = nick().charAt(0).toUpperCase();  /* sem foto: inicial do nome */
  paintReview();
  try {  /* voltou do Google: avisa que entrou */
    if (user && !framed && sessionStorage.getItem('zox_oauth')) { sessionStorage.removeItem('zox_oauth'); setTimeout(function () { saudar('Você entrou!'); }); }
  } catch (e) {}
  window.dispatchEvent(new CustomEvent('zox-conta', { detail: user ? { id: user.id, email: user.email, nome: nick() } : null }));
});
var q = new URLSearchParams(location.search);
if (q.get('error_description')) { open('login'); msg('O login não foi concluído. Tente novamente.'); }
else if (rec()) sb.auth.getSession().then(function (r) { r.data.session ? open('nova') : rec(false); });
window.zoxConta = sb;
window.zoxAbrir = open;
window.zoxNomeLivre = livre;
window.zoxEntrar = function () { open('login'); };
document.addEventListener('focusin', function (ev) { if (ev.target.id === 'rvN') paintReview(); });
})();
