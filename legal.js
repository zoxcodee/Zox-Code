(function(){
/* PREENCHA AQUI */
var E={nome:'Leonardo Gabriel',doc:'',end:'',email:'suportezoxcode@gmail.com',fone:'(19) 98146-9785',ga:'' /* ID do Google Analytics, ex.: G-XXXX */};
var d=document,$=function(s){return d.querySelector(s)},all=function(s){return d.querySelectorAll(s)};
var home=!!$('.nav-center'),base=home?'#':'index.html#';
var quem=[E.nome,E.doc,E.end].filter(Boolean).join(', ')+'. E-mail: '+E.email+'. WhatsApp: '+E.fone+'.';
var P={
privacidade:['Política de privacidade',[
['Responsável',quem],
['Dados coletados','Pedidos: nome, usuário do Discord, e-mail e observações. Pagamento com cartão: nome e CPF/CNPJ do titular e dados do cartão, tratados pelo Mercado Pago. Suporte: nome, e-mail, Discord, assunto, mensagens e anexos. Avaliações: nome, nota e comentário, que ficam públicos.'],
['Para que usamos','Executar o pedido, prestar suporte, cumprir obrigações legais e, com seu consentimento, medir visitas.'],
['Com quem compartilhamos','Supabase (banco de dados), Mercado Pago (pagamentos), GitHub Pages (hospedagem), Google Fonts e jsDelivr (arquivos do site), ViaCEP e IBGE (se usados em consultas), visitorbadge.io e Google Analytics (somente se aceitos). Alguns podem tratar dados fora do Brasil.'],
['Prazo','Guardamos os dados enquanto forem necessários ao atendimento ou exigidos por lei.'],
['Seus direitos (LGPD, art. 18)','Você pode pedir acesso, correção, exclusão, portabilidade ou revogar o consentimento pelo e-mail acima. Também pode reclamar à ANPD.']]],
termos:['Termos de uso',[
['Quem presta o serviço',quem],
['Serviços','Desenvolvimento sob encomenda. Escopo, preço e prazo são combinados antes do início.'],
['Uso do site','É proibido tentar invadir, sobrecarregar, enviar conteúdo ilegal ou publicar avaliação falsa.'],
['Propriedade','Marca e conteúdo do site pertencem à Zox Code ou a seus titulares. Os direitos sobre o projeto entregue seguem o que for combinado no pedido.'],
['Lei aplicável','Leis do Brasil, incluindo o Código de Defesa do Consumidor. O consumidor pode usar o foro do próprio domicílio.']]],
cookies:['Política de cookies',[
['Necessários','Armazenamento local para tema, carrinho, pedidos e sua escolha de cookies.'],
['Opcionais','Contador de visitas e Google Analytics. Só carregam se você aceitar.'],
['Mudar de ideia','Use o link “Gerenciar cookies” no rodapé.']]],
reembolso:['Política de reembolso',[
['Arrependimento','Em compras pela internet, você pode desistir em até 7 dias da contratação ou do recebimento, sem justificar, com devolução integral (CDC, art. 49).'],
['Como pedir','Envie o número ou os dados do pedido para '+E.email+' ou pelo WhatsApp '+E.fone+'.'],
['Depois de 7 dias','Em projeto não concluído, devolvemos o valor da parte ainda não executada.'],
['Defeitos','Falhas no que foi entregue são tratadas conforme as garantias do CDC.']]]};
var css=d.createElement('style');css.textContent='.zx-off{display:none!important}.zx-doc{max-width:760px;margin:0 auto;padding:110px 20px 60px;line-height:1.7}.zx-doc h2{margin:0 0 20px}.zx-voltar{display:inline-flex;align-items:center;min-height:44px;margin:0 0 18px;padding:0 20px;border-radius:999px;border:0;background:#0066ff;color:#fff;font:600 .95rem system-ui,sans-serif;cursor:pointer}p+.zx-voltar{margin:28px 0 0}@media(max-width:900px){.zx-doc{padding-top:150px}}.zx-doc h3{margin:22px 0 4px}:focus-visible{outline:3px solid #ffbf47!important;outline-offset:2px}.nav-center a.on{color:#fff!important}.zx-ck{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);width:min(460px,calc(100% - 24px));max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;z-index:2147483000;background:#14161c;color:#e8eaf0;border:1px solid #2c303b;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.6);padding:24px;text-align:center;font:400 .92rem/1.55 system-ui,sans-serif;animation:zx-up .45s ease-out}@keyframes zx-up{from{opacity:0;transform:translate(-50%,40px)}}.zx-ck strong{display:block;font-size:1.2rem;color:#fff;margin-bottom:6px}.zx-links{display:flex;justify-content:center;flex-wrap:wrap;gap:20px;margin:12px 0 16px}.zx-ck a,.zx-ck .zx-lk,.zx-dlg a{color:#5eead4;text-decoration:underline;background:none;border:0;padding:4px 0;font:inherit;cursor:pointer}.zx-bts{display:flex;flex-direction:column;gap:10px}.zx-b{width:100%;padding:14px 20px;border-radius:12px;border:2px solid #2dd4bf;background:#2dd4bf;color:#06201c;font:700 1rem system-ui,sans-serif;cursor:pointer}.zx-b:hover{filter:brightness(1.1)}.zx-b.zx-ghost{background:transparent;color:#5eead4}.zx-dlg{border:1px solid #2c303b;border-radius:20px;padding:24px;width:min(460px,92vw);max-height:85vh;box-sizing:border-box;background:#14161c;color:#e8eaf0;line-height:1.5;text-align:left}.zx-dlg::backdrop{background:rgba(0,0,0,.65)}.zx-dlg h2{margin:0 0 8px;font-size:1.25rem;color:#fff}.zx-cat{display:flex;gap:16px;justify-content:space-between;align-items:center;border-top:1px solid #2c303b;padding:14px 0}.zx-cat input{width:22px;height:22px;flex:none;accent-color:#2dd4bf}.zx-ok{display:flex;gap:8px;margin:12px 0;text-align:left;font-size:.9rem}.zx-ok input{width:18px;height:18px;flex:none}.zx-ok a,.zx-foot a{color:inherit;text-decoration:underline}.zx-foot{text-align:center;padding:16px;font-size:.85rem;line-height:2}.zx-skip{position:absolute;left:-999px}.zx-skip:focus{left:8px;top:8px;z-index:100000;background:#fff;color:#000;padding:8px}@media(prefers-reduced-motion:reduce){*{animation:none!important;scroll-behavior:auto!important}}';d.head.appendChild(css);

var views=[],anterior='';
function voltar(){
 if(anterior){history.pushState(null,'','#'+anterior);route()}
 else if(d.referrer.indexOf(location.origin+'/')===0&&history.length>1)history.back();
 else{history.pushState(null,'','#inicio');route()}
}
window.zxVoltar=voltar;
d.addEventListener('click',function(e){if(e.target.closest('.zx-voltar'))voltar()});
if(home){
 var foot=$('footer.footer');
 Object.keys(P).forEach(function(k){var s=d.createElement('section');s.id=k;s.innerHTML='<div class="zx-doc"><button type="button" class="zx-voltar">← Voltar</button><h2>'+P[k][0]+'</h2>'+P[k][1].map(function(x){return '<h3>'+x[0]+'</h3><p>'+x[1]+'</p>'}).join('')+'<button type="button" class="zx-voltar">← Voltar</button>'+'<p>Atualizado em 11/12/2026.</p></div>';foot.parentNode.insertBefore(s,foot)});
 views=['inicio','planos','portfolio','avaliacoes','faq','contato'].concat(Object.keys(P)).map(function(i){return d.getElementById(i)}).filter(Boolean);
}
function viewOf(el){for(var i=0;i<views.length;i++)if(views[i].contains(el))return views[i]}
function show(v){
 if(!P[v.id])anterior=v.id;
 views.forEach(function(x){x.classList.toggle('zx-off',x!==v)});
 all('.visits-embed,#zx-intro,#zx-fx').forEach(function(h){h.classList.toggle('zx-off',v.id!=='inicio')});
 all('.nav-center a').forEach(function(a){a.getAttribute('href')==='#'+v.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 scrollTo(0,0);setTimeout(function(){dispatchEvent(new Event('resize'))},60);
}
function route(){var el=d.getElementById(location.hash.slice(1)),v=el&&viewOf(el);show(v||views[0])}
function mark(){var c=views.filter(function(x){return !x.classList.contains('zx-off')})[0];if(c)all('.nav-center a,.zx-mm a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+c.id)})}
if(views.length){
 new MutationObserver(mark).observe(d.body,{subtree:true,attributes:true,attributeFilter:['class']});
 var siv=Element.prototype.scrollIntoView;
 Element.prototype.scrollIntoView=function(o){var v=viewOf(this);if(v&&v.classList.contains('zx-off')){history.pushState(null,'','#'+v.id);show(v)}if(this!==v)siv.call(this,o)};
 d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var el=d.getElementById(a.getAttribute('href').slice(1)),v=el&&viewOf(el);if(!v)return;e.preventDefault();e.stopPropagation();history.pushState(null,'','#'+el.id);show(v);if(el!==v||a.classList.contains('zx-hint'))siv.call(el)},true);
 addEventListener('popstate',route);addEventListener('hashchange',route);route();
}

/* Suporte: política e termos abrem por cima, sem sair do ticket */
if($('#pane')){
 var cs=d.createElement('style');cs.textContent='.zx-leg{margin:auto;padding:0;overflow:hidden;width:min(560px,94vw);height:85vh}.zx-leg[open]{display:flex;flex-direction:column}.zx-leg-h{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid #2c303b}.zx-leg-h h2{flex:1;margin:0}.zx-leg-x{width:44px;height:44px;flex:none;border-radius:50%;border:1px solid #2c303b;background:transparent;color:#fff;font-size:18px;cursor:pointer}.zx-leg-b{flex:1;overflow:auto;padding:4px 18px 20px}.zx-leg-b h3{margin:18px 0 6px}.zx-leg-b p{margin:0 0 10px}.zx-leg-b ul{margin:0 0 10px;padding-left:20px}';d.head.appendChild(cs);
 window.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]'),m=a&&/#(privacidade|termos)$/.exec(a.getAttribute('href'));if(!m)return;
  e.preventDefault();e.stopImmediatePropagation();
  var k=m[1],g=d.createElement('dialog');g.className='zx-dlg zx-leg';g.setAttribute('aria-labelledby','zx-leg-t');
  g.innerHTML='<div class="zx-leg-h"><h2 id="zx-leg-t">'+P[k][0]+'</h2><button type="button" class="zx-leg-x" aria-label="Fechar">✕</button></div><div class="zx-leg-b" tabindex="0">'+P[k][1].map(function(x){return '<h3>'+x[0]+'</h3><p>'+x[1]+'</p>'}).join('')+'</div>';
  d.body.appendChild(g);g.querySelector('.zx-leg-x').onclick=function(){g.close()};g.addEventListener('close',function(){g.remove()});g.showModal();
  /* privacidade: usa o mesmo texto completo do site, se conseguir carregar */
  if(k==='privacidade'&&window.fetch)fetch('index.html').then(function(r){return r.ok?r.text():''}).then(function(t){
   var c=t&&new DOMParser().parseFromString(t,'text/html').querySelector('#zxpv .zxpv-bd');if(!c)return;
   c.querySelectorAll('button,script').forEach(function(b){b.remove()});g.querySelector('.zx-leg-b').innerHTML=c.innerHTML}).catch(function(){});
 },true);
}

/* e-mail: nunca abre dentro da janela do suporte. No PC abre o Gmail em nova aba; no celular, o app de e-mail */
window.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(!a)return;
 e.preventDefault();e.stopImmediatePropagation();
 var h=a.getAttribute('href'),to=h.slice(7).split('?')[0];
 if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent))window.open(h,'_blank');
 else window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(decodeURIComponent(to)),'_blank','noopener');
},true);

/* consentimento nos formulários */
var SEND='#rvB,[data-a="s2"],#ct';
function consent(){all(SEND).forEach(function(b){if(b.previousElementSibling&&b.previousElementSibling.classList.contains('zx-ok'))return;var l=d.createElement('label');l.className='zx-ok';l.innerHTML='<input type="checkbox"><span>Li a <a href="'+base+'privacidade" target="_self">Política de privacidade</a> e os <a href="'+base+'termos">Termos de uso</a> e autorizo o uso dos dados para este envio.</span>';b.parentNode.insertBefore(l,b)})}
d.addEventListener('click',function(e){var b=e.target.closest(SEND);if(!b)return;var c=b.previousElementSibling&&b.previousElementSibling.querySelector('input');if(c&&!c.checked){e.preventDefault();e.stopImmediatePropagation();c.focus();alert('Marque a caixa de consentimento para enviar.')}},true);

function a11y(){all('img:not([alt])').forEach(function(i){i.alt=''});all('button[title]:not([aria-label])').forEach(function(b){b.setAttribute('aria-label',b.title)});all('input[placeholder]:not([aria-label]),textarea[placeholder]:not([aria-label])').forEach(function(i){if(!i.labels||!i.labels.length)i.setAttribute('aria-label',i.placeholder)})}
new MutationObserver(function(){consent();a11y()}).observe(d.body,{childList:true,subtree:true});consent();a11y();

/* cookies, analytics e terceiros */
function load(){if(E.ga){var s=d.createElement('script');s.src='https://www.googletagmanager.com/gtag/js?id='+E.ga;d.head.appendChild(s);window.dataLayer=[];var g=function(){dataLayer.push(arguments)};g('js',new Date());g('config',E.ga)}}
function get(){try{return localStorage.getItem('zx_cookie_v2')}catch(e){return null}}
function save(v){var old=get();try{localStorage.setItem('zx_cookie_v2',v)}catch(x){}var b=$('.zx-ck');if(b)b.remove();if(v==='sim'&&old!=='sim')load();else if(v==='nao'&&old==='sim')location.reload()}
function prefs(){var m=d.createElement('dialog');m.className='zx-dlg';m.setAttribute('aria-labelledby','zx-t');m.innerHTML='<h2 id="zx-t">Configurações de cookies</h2><p>Escolha o que podemos usar. Veja a <a href="'+base+'cookies">Política de cookies</a>.</p><label class="zx-cat"><span><b>Necessários (sempre ativos)</b><br>Tema, carrinho, pedidos e sua escolha de cookies.</span><input type="checkbox" checked disabled></label><label class="zx-cat"><span><b>Estatísticas</b><br>Contagem e análise de visitas.</span><input type="checkbox" id="zx-st"></label><div class="zx-bts"><button class="zx-b" data-v="ok">Salvar escolhas</button><button class="zx-b zx-ghost" data-v="x">Cancelar</button></div>';d.body.appendChild(m);m.querySelector('#zx-st').checked=get()==='sim';m.addEventListener('close',function(){m.remove()});m.onclick=function(e){if(e.target.closest('a'))return m.close();var v=e.target.getAttribute('data-v');if(!v)return;if(v==='ok')save(m.querySelector('#zx-st').checked?'sim':'nao');m.close()};m.showModal()}
function banner(){var b=d.createElement('div');b.className='zx-ck';b.setAttribute('role','region');b.setAttribute('aria-label','Aviso de cookies');b.innerHTML='<strong>Este site usa cookies</strong>Usamos o necessário para o site funcionar e, se você permitir, medimos as visitas.<div class="zx-links"><a href="'+base+'cookies">Política de cookies</a><button class="zx-lk" data-v="cfg">Gerenciar preferências</button></div><div class="zx-bts"><button class="zx-b" data-v="sim">Aceitar todos os cookies</button><button class="zx-b" data-v="nao">Rejeitar cookies</button></div>';b.onclick=function(e){var v=e.target.getAttribute('data-v');if(v==='cfg')prefs();else if(v)save(v)};d.body.appendChild(b)}
var f=d.createElement('div');f.className='zx-foot';f.innerHTML=Object.keys(P).map(function(k){return '<a href="'+base+k+'">'+P[k][0]+'</a>'}).join(' | ')+' | <a href="#gerenciar" class="zx-man" role="button">Gerenciar cookies</a><br>'+quem;f.querySelector('.zx-man').onclick=function(e){e.preventDefault();prefs()};($('footer.footer')||d.body).appendChild(f);
if(home){var k=d.createElement('a');k.className='zx-skip';k.href='#conteudo';k.onclick=function(e){e.preventDefault();var m=views.filter(function(x){return !x.classList.contains('zx-off')})[0];m.tabIndex=-1;m.focus()};k.textContent='Pular para o conteúdo';d.body.prepend(k)}
if(get()==='sim')load();else if(!get())banner();
})();
