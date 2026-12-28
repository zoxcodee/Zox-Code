/* ZOX CODE — Conta do cliente: e-mail/senha, Google, Apple, passkey (Face ID) e recuperação por código */
(function () {
'use strict';
var URL_ = 'https://kgsjuosvkgkpbiioovyt.supabase.co';
var KEY = 'sb_publishable_9mgod_MZQ3QNGDs6d6RErg_ahL_xSqj';
if (!window.supabase) return;
var sb = window.supabase.createClient(URL_, KEY, { auth: {
  storageKey: 'zox_cliente', flowType: 'pkce', experimental: { passkey: true } } });

var user = null, email = '', timer = null;
var cfg = fetch(URL_ + '/auth/v1/settings', { headers: { apikey: KEY } })
  .then(function (r) { return r.json(); }).catch(function () { return {}; });
function rec(v) { try { if (v === undefined) return sessionStorage.getItem('zox_rec'); v ? sessionStorage.setItem('zox_rec', '1') : sessionStorage.removeItem('zox_rec'); } catch (e) {} }

var css = document.createElement('style');
css.textContent = '#zc{box-sizing:border-box;position:fixed;inset:0;margin:auto;height:fit-content;max-height:calc(100dvh - 28px);overflow:auto;box-shadow:0 30px 80px rgba(0,0,0,.55);text-align:center;border:1px solid rgba(128,128,128,.25);border-radius:24px;padding:32px 30px 26px;width:min(400px,calc(100vw - 28px));background:var(--bg-primary,#fff);color:var(--text-primary,#111);font:inherit}'
+ '#zc::backdrop{background:rgba(0,0,0,.65);backdrop-filter:blur(4px)}#zc h2{margin:0 0 6px;font-size:1.5rem}#zc .av{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(145deg,#3b8bff,#0052cc);color:#fff}#zc p:empty{display:none}#zc form{margin-top:18px}#zc p{margin:0 0 12px;font-size:.88rem;opacity:.75}'
+ '#zc input{box-sizing:border-box;width:100%;margin:0 0 10px;padding:12px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font-size:16px}'
+ '#zc button{font:inherit;cursor:pointer}#zc .b{width:100%;margin-top:8px;padding:12px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font-weight:600}'
+ '#zc .p{background:#0066ff;border-color:#0066ff;color:#fff}#zc .l{border:0;background:none;color:#3b8bff;padding:10px 0 0;font-size:.88rem;display:block;margin:auto}'
+ '#zc .x{position:absolute;top:10px;right:14px;border:0;background:none;color:inherit;font-size:1.2rem}#zc .m{min-height:1.2em;margin:10px 0 0;text-align:center;color:#ef4444;opacity:1}#zc .m.ok{color:#16a34a}'
+ '#zc-btn{order:99;display:inline-grid;place-items:center;flex:none;cursor:pointer}#zc-btn.on{color:#3b8bff}';
document.head.appendChild(css);

var ICON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>';
var dlg = document.createElement('dialog'); dlg.id = 'zc'; document.body.appendChild(dlg);
var btn = document.createElement('button'); btn.id = 'zc-btn'; btn.type = 'button'; btn.className = 'theme-toggle'; btn.innerHTML = ICON;
function label(t) { btn.title = t; btn.setAttribute('aria-label', t); }
label('Entrar');
var nav = document.querySelector('.nav-right');
if (nav) nav.appendChild(btn); else document.body.appendChild(btn);
btn.onclick = function () { open(rec() ? 'nova' : user ? 'conta' : 'login'); };

function inp(id, type, ph, ac, extra) { return '<input id="' + id + '" type="' + type + '" placeholder="' + ph + '" aria-label="' + ph + '" autocomplete="' + ac + '" ' + (extra || '') + ' required>'; }
var MAIL = inp('e', 'email', 'Seu e-mail', 'username webauthn');
var CODE = inp('c', 'text', 'Código recebido no e-mail', 'one-time-code', 'inputmode="numeric" maxlength="10"');
var NEW = inp('s', 'password', 'Nova senha (mín. 8)', 'new-password', 'minlength="8"') + inp('s2', 'password', 'Repita a senha', 'new-password', 'minlength="8"');
function main(t) { return '<button class="b p" type="submit">' + t + '</button>'; }
function link(go, t) { return '<button type="button" class="l" data-go="' + go + '">' + t + '</button>'; }
var SOCIAL = '<button type="button" class="b" data-o="google">Continuar com Google</button>'
  + '<button type="button" class="b" data-o="apple">Continuar com Apple</button>';

var V = {
  login: ['Entrar', '', MAIL + inp('s', 'password', 'Senha', 'current-password') + main('Entrar') + SOCIAL
    + '<button type="button" class="b" data-pk>Entrar com Face ID / Passkey</button>' + link('esqueci', 'Esqueci minha senha') + link('criar', 'Criar uma conta')],
  criar: ['Criar conta', '', MAIL + NEW + main('Criar conta') + SOCIAL + link('login', 'Já tenho conta')],
  confirmar: ['Confirme seu e-mail', 'Digite o código que enviamos.', CODE + main('Confirmar') + link('reenviar', 'Reenviar código') + link('login', 'Voltar')],
  esqueci: ['Recuperar senha', 'Enviaremos um código para o seu e-mail.', MAIL + main('Enviar código') + link('login', 'Voltar')],
  codigo: ['Digite o código', 'Se o e-mail tiver conta, o código chegará em instantes.', CODE + main('Verificar código') + link('reenviar', 'Reenviar código') + link('login', 'Voltar')],
  nova: ['Criar nova senha', 'Escolha sua nova senha.', NEW + main('Salvar nova senha')],
  conta: ['Minha conta', '', '<button type="button" class="b p" data-reg>Ativar Face ID / Passkey neste aparelho</button>'
    + '<button type="button" class="b" data-go="nova">Alterar senha</button><button type="button" class="b" data-out>Sair</button>']
};
var view = 'login';

function open(v) {
  view = v;
  dlg.innerHTML = '<button type="button" class="x" aria-label="Fechar">✕</button><div class="av">' + ICON + '</div><h2>' + V[v][0] + '</h2><p></p><form>' + V[v][2] + '</form><p class="m" role="alert"></p>';
  dlg.querySelector('p').textContent = v === 'conta' && user ? user.email : V[v][1];
  var e = dlg.querySelector('#e'); if (e) e.value = email;
  if (!dlg.open) dlg.showModal();
}
function msg(t, ok) { var m = dlg.querySelector('.m'); if (m) { m.textContent = t; m.className = ok ? 'm ok' : 'm'; } }
function close() {
  if (rec()) { rec(false); sb.auth.signOut({ scope: 'local' }); }  /* saiu sem trocar a senha */
  dlg.close();
}
function pt(err) {
  var c = err.code || '', m = err.message || '';
  if (c === 'invalid_credentials') return 'E-mail ou senha incorretos.';
  if (c === 'otp_expired') return 'Código errado ou vencido.';
  if (c === 'weak_password') return 'Senha fraca. Use letras e números.';
  if (c === 'same_password') return 'Use uma senha diferente da atual.';
  if (c === 'passkey_disabled') return 'Face ID ainda não foi ativado no sistema.';
  if (c === 'webauthn_credential_exists') return 'Este aparelho já está cadastrado.';
  if (/rate_limit/.test(c)) return 'Muitas tentativas. Aguarde um pouco.';
  if (/abort|cancel|not allowed|timed out/i.test(m + err.name)) return 'Operação cancelada.';
  return 'Não foi possível concluir. Tente novamente.';
}
function run(p, ok) {
  msg('Aguarde...', true);
  var all = dlg.querySelectorAll('form button'); all.forEach(function (b) { b.disabled = true; });
  return Promise.resolve(p).then(function (r) {
    if (r && r.error) throw r.error;
    msg(''); if (ok) ok(r && r.data);
  }).catch(function (e) { msg(pt(e)); })
    .then(function () { all.forEach(function (b) { b.disabled = false; }); });
}
function done(t) { open('conta'); msg(t, true); }

function resend() {
  if (timer) return msg('Aguarde 1 minuto para reenviar.');
  timer = setTimeout(function () { timer = null; }, 60000);
  run(view === 'confirmar' ? sb.auth.resend({ type: 'signup', email: email }) : sb.auth.resetPasswordForEmail(email),
    function () { msg('Código reenviado.', true); });
}

dlg.addEventListener('cancel', function (ev) { ev.preventDefault(); close(); });
dlg.addEventListener('click', function (ev) {
  var t = ev.target.closest('button'); if (!t) return;
  if (t.classList.contains('x')) return close();
  var go = t.dataset.go;
  if (go === 'reenviar') return resend();
  if (go) { var e = dlg.querySelector('#e'); if (e) email = e.value.trim(); return open(go); }
  if (t.dataset.o) {
    var p = t.dataset.o;
    return run(cfg.then(function (c) {
      if (c.external && !c.external[p]) return msg('Login com ' + (p === 'google' ? 'Google' : 'Apple') + ' ainda não está disponível.');
      return sb.auth.signInWithOAuth({ provider: p, options: { redirectTo: location.origin + location.pathname } })
        .then(function (r) { if (r.error) throw r.error; });
    }));
  }
  if (t.hasAttribute('data-pk') || t.hasAttribute('data-reg')) {
    if (!window.PublicKeyCredential) return msg('Este navegador não suporta Face ID / Passkey.');
    return t.hasAttribute('data-pk')
      ? run(sb.auth.signInWithPasskey(), function () { done('Você entrou!'); })
      : run(sb.auth.registerPasskey(), function () { msg('Face ID / Passkey ativado!', true); });
  }
  if (t.hasAttribute('data-out')) return run(sb.auth.signOut({ scope: 'local' }), function () { dlg.close(); });
});

dlg.addEventListener('submit', function (ev) {
  ev.preventDefault();
  var val = function (id) { var el = dlg.querySelector('#' + id); return el ? el.value : ''; };
  if (dlg.querySelector('#e')) email = val('e').trim().toLowerCase();
  var s = val('s'), code = val('c').replace(/\D/g, '');
  if (dlg.querySelector('#s2') && s !== val('s2')) return msg('As senhas não são iguais.');
  if (view === 'login') run(sb.auth.signInWithPassword({ email: email, password: s }).then(function (r) {
    if (r.error && r.error.code === 'email_not_confirmed') { sb.auth.resend({ type: 'signup', email: email }); open('confirmar'); return {}; }
    if (!r.error) done('Você entrou!');
    return r;
  }));
  else if (view === 'criar') run(sb.auth.signUp({ email: email, password: s }), function (d) {
    d.session ? done('Conta criada!') : open('confirmar');
  });
  else if (view === 'confirmar') run(sb.auth.verifyOtp({ email: email, token: code, type: 'email' }), function () { done('Conta confirmada!'); });
  else if (view === 'esqueci') run(sb.auth.resetPasswordForEmail(email), function () { open('codigo'); });
  else if (view === 'codigo') {
    rec(true);
    run(sb.auth.verifyOtp({ email: email, token: code, type: 'recovery' }).then(function (r) { if (r.error) rec(false); return r; }),
      function () { open('nova'); });
  }
  else if (view === 'nova') run(sb.auth.updateUser({ password: s }), function () { rec(false); done('Senha alterada!'); });
});

sb.auth.onAuthStateChange(function (ev, session) {
  user = session ? session.user : null;
  label(user ? 'Minha conta' : 'Entrar'); btn.classList.toggle('on', !!user);
});
var q = new URLSearchParams(location.search);
if (q.get('error_description')) { open('login'); msg('O login não foi concluído. Tente novamente.'); }
else if (rec()) sb.auth.getSession().then(function (r) { r.data.session ? open('nova') : rec(false); });
window.zoxConta = sb;
})();
