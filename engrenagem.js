/* Zox Code — engrenagens 3D no fundo (WebGL puro, segue a cor do tema) */
(function(){
var c=document.createElement('canvas');c.id='zx-gear';c.setAttribute('aria-hidden','true');
var gl=c.getContext('webgl',{alpha:true,antialias:true});if(!gl)return;
/* abertura própria, antes do conteúdo */
var intro_=document.createElement('section'),stage=document.createElement('div'),cap=document.createElement('div'),hero=document.querySelector('.hero');
intro_.id='zx-intro';stage.className='zx-stage';cap.className='zx-cap';
cap.innerHTML='<h2>Zox Code</h2><p>Sites, sistemas e bots feitos sob encomenda</p>';
var hint=document.createElement('a');hint.className='zx-hint';hint.href='#inicio';hint.textContent='Role para montar';
stage.append(c,cap,hint);intro_.append(stage);
if(hero)hero.before(intro_);else document.body.prepend(intro_);
var nav=document.querySelector('.navbar');function medir(){var n=nav?nav.offsetHeight:0;stage.style.top=n+'px';stage.style.height='calc(100svh - '+n+'px)'}
medir();addEventListener('resize',medir);
var TAU=Math.PI*2;
function gear(N,R,spokes){
  var v=[],D=.14,H=.11;
  function tri(a,b,d){var u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],
    n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];var mx=(a[0]+b[0]+d[0])/3,my=(a[1]+b[1]+d[1])/3,id=Math.floor((Math.atan2(my,mx)+Math.PI)/TAU*9)+(Math.hypot(mx,my)>R*.6?10:20)+N*31,h=function(m){var x=Math.sin(id*m)*43758.5;return(x-Math.floor(x))*2-1},k=[h(12.9),h(78.2),h(37.7)];[a,b,d].forEach(function(p){v.push(p[0],p[1],p[2],n[0],n[1],n[2],k[0],k[1],k[2])})}
  function quad(a,b,d,e){tri(a,b,d);tri(a,d,e)}
  function P(r,a,z){return[r*Math.cos(a),r*Math.sin(a),z]}
  function ring(outer,inner,h){ /* outer: lista [raio,ângulo] */
    outer.forEach(function(p,i){var q=outer[(i+1)%outer.length],a=p[1],b=q[1];if(b<a)b+=TAU;
      quad(P(inner,a,h),P(p[0],a,h),P(q[0],b,h),P(inner,b,h));
      quad(P(inner,b,-h),P(q[0],b,-h),P(p[0],a,-h),P(inner,a,-h));
      quad(P(p[0],a,-h),P(q[0],b,-h),P(q[0],b,h),P(p[0],a,h));
      quad(P(inner,a,h),P(inner,b,h),P(inner,b,-h),P(inner,a,-h));});
  }
  function circle(r){var o=[];for(var i=0;i<72;i++)o.push([r,i/72*TAU]);return o}
  var teeth=[],s=TAU/N,root=R-.07,tip=R+.07;
  for(var i=0;i<N;i++)[[-.5,root],[-.32,root],[-.17,tip],[.17,tip],[.32,root]].forEach(function(t){teeth.push([t[1],(i+t[0])*s])});
  var rim=root-D*R;ring(teeth,rim,H);ring(circle(R*.28),R*.13,H*1.35);
  for(var k=0;k<spokes;k++){var a=k/spokes*TAU,x=Math.cos(a),y=Math.sin(a),w=R*.055;
    var p=function(r,side,z){return[x*r-y*side*w,y*r+x*side*w,z]},r0=R*.26,r1=rim+.01,h=H*.6;
    quad(p(r0,-1,h),p(r1,-1,h),p(r1,1,h),p(r0,1,h));
    quad(p(r0,-1,-h),p(r1,-1,-h),p(r1,-1,h),p(r0,-1,h));
    quad(p(r0,1,h),p(r1,1,h),p(r1,1,-h),p(r0,1,-h));}
  var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  return{b:buf,n:v.length/9};
}
function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s}
var pr=gl.createProgram();
gl.attachShader(pr,sh(35633,'attribute vec3 p,n,k;uniform float a,s,asp,br;uniform vec3 off;uniform vec2 tilt,pos;varying vec3 N,V,L;'+
'mat3 rz(float t){return mat3(cos(t),sin(t),0.,-sin(t),cos(t),0.,0.,0.,1.);}'+
'void main(){float x=tilt.x,y=tilt.y;mat3 T=mat3(cos(y),0.,-sin(y),0.,1.,0.,sin(y),0.,cos(y))*mat3(1.,0.,0.,0.,cos(x),sin(x),0.,-sin(x),cos(x));'+
'vec3 q=T*(rz(a+br*k.x*2.5)*p+k*br*1.7+off)*s+vec3(pos,-4.);L=p;N=T*rz(a)*n;V=-q;gl_Position=vec4(q.x*2.4/asp,q.y*2.4,-1.02*q.z-.2,-q.z);}'));
gl.attachShader(pr,sh(35632,'precision mediump float;uniform vec3 col;uniform float dk,tm;varying vec3 N,V,L;'+
'void main(){vec3 n=normalize(N),v=normalize(V),l=normalize(vec3(-.5,.7,.6));float d=max(dot(n,l),0.),'+
'sp=pow(max(dot(n,normalize(l+v)),0.),28.),f=pow(1.-abs(dot(n,v)),2.);'+
'vec3 metal=mix(vec3(.34,.38,.48),vec3(.09,.1,.13),dk);vec3 c=metal*(.55+.6*d)+col*(.22+.35*max(dot(n,vec3(.8,-.5,.2)),0.)+f*.9)+sp*.7;c+=(col*1.4+.25)*pow(max(sin(length(L.xy)*7.-tm),0.),30.);gl_FragColor=vec4(c,1.);}'));
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
var U={};['a','s','asp','off','tilt','pos','col','dk','tm','br'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
var A=gl.getAttribLocation(pr,'p'),B=gl.getAttribLocation(pr,'n');gl.enableVertexAttribArray(A);gl.enableVertexAttribArray(B);var K=gl.getAttribLocation(pr,'k');gl.enableVertexAttribArray(K);
var col=[0,.4,1],dk=0;
function theme(){
  var h=getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim().slice(1);
  if(h.length===6)col=[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)/255});
  var m=getComputedStyle(document.body).backgroundColor.match(/\d+/g);
  var t=document.documentElement.getAttribute('data-theme');dk=t?+(t==='dark'):+(m&&+m[0]<128);
  
}
new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});theme();
var prog=0,still=matchMedia('(prefers-reduced-motion: reduce)').matches,cur=scrollY,mx=0,my=0,sx=0,sy=0,t0=0,last=scrollY,heat=0,sparks=[];
/* trem de engrenagens: [dentes, pai, direção do encaixe, profundidade ao desmontar] */
var G=[[20,-1,0,0],[10,0,-2.5,1.1],[14,0,.65,-1.2],[8,2,-.35,1.5]],R=.0465;
G.forEach(function(g,i){g.m=gear(g[0],g[0]*R,i%2?5:6);var P=G[g[1]],d=P?(P[0]+g[0])*R:0;
  g.x=P?P.x+d*Math.cos(g[2]):0;g.y=P?P.y+d*Math.sin(g[2]):0});
var fx=document.createElement('canvas');fx.id='zx-fx';fx.setAttribute('aria-hidden','true');c.after(fx);var f=fx.getContext('2d');
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
  var k=e.target.closest&&e.target.closest('.service-card');if(!k||still)return;var r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  k.style.setProperty('--mx',x*100+'%');k.style.setProperty('--my',y*100+'%');
  k.style.setProperty('transform','perspective(700px) rotateX('+(.5-y)*9+'deg) rotateY('+(x-.5)*9+'deg) translateY(-6px)','important');
  k.onpointerleave=function(){k.style.removeProperty('transform')}},{passive:true});
/* logo em 3D: só o símbolo, com espessura, neon e reflexo; monta em estilhaços */
var logo=new Image(),L=480,face=document.createElement('canvas'),side=document.createElement('canvas'),art=document.createElement('canvas'),inkOk='';
face.width=face.height=side.width=side.height=art.width=art.height=L;logo.src='./zox-logo.png';
function prepara(dark){
  var u=logo.naturalWidth,g=face.getContext('2d'),m=L*.1;
  g.clearRect(0,0,L,L);g.drawImage(logo,u*.235,u*.14,u*.54,u*.54,m,m,L-m*2,L-m*2);
  if(!dark)try{var d=g.getImageData(0,0,L,L),p=d.data;for(var i=0;i<p.length;i+=4)if(p[i]>200&&p[i+1]>200){p[i]=16;p[i+1]=24;p[i+2]=52}g.putImageData(d,0,0)}catch(e){}
  var k=side.getContext('2d');k.globalCompositeOperation='source-over';k.clearRect(0,0,L,L);k.drawImage(face,0,0);
  k.globalCompositeOperation='source-in';k.fillStyle=dark?'#06307e':'#0a3fa8';k.fillRect(0,0,L,L);
}
function drawLogo(w,h,o,px,py,sc,dark){
  if(!logo.naturalWidth)return;
  if(inkOk!=='k'+dark){prepara(dark);inkOk='k'+dark}
  var g=art.getContext('2d'),T=still?0:performance.now(),dx=Math.sin(T*.0007)*1.6-sx*5,dy=2-sy*3;
  g.globalCompositeOperation='source-over';g.clearRect(0,0,L,L);
  g.shadowColor=col[0]>col[2]?'#ffbe3c':'#00b4ff';g.shadowBlur=38;g.drawImage(side,dx*12,dy*12);g.shadowBlur=0;
  for(var z=11;z>0;z--)g.drawImage(side,dx*z,dy*z);
  g.drawImage(face,0,0);
  var x0=(T*.00035%2.4-.7)*L,r=g.createLinearGradient(x0,0,x0+L*.35,L*.2);
  r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.5,'rgba(190,235,255,.85)');r.addColorStop(1,'rgba(255,255,255,0)');
  g.globalCompositeOperation='source-atop';g.fillStyle=r;g.fillRect(0,0,L,L);
  var cx=(1+px*.6/(w/h))*w/2,cy=(1-py*.6)*h/2+Math.sin(T*.0012)*6,S=sc*.6*h/2*1.4,n=4,q=L/n,z0=S/L;
  f.save();f.globalAlpha=(1-o*.3);
  for(var i=0;i<n*n*2;i++){var c0=(i>>1)%n,r0=(i>>1)/n|0,up=i&1,
    P=up?[[0,0],[1,0],[1,1]]:[[0,0],[1,1],[0,1]],mx=(c0+(up?.67:.33))*q,my=(r0+(up?.33:.67))*q,rx=Math.sin(i*91.7),ry=Math.cos(i*47.3);
    f.save();f.translate(cx+(mx-L/2)*z0+rx*o*S*1.4,cy+(my-L/2)*z0+ry*o*S*1.4);f.rotate(rx*o*4);f.scale(z0,z0);
    if(o>.002){f.beginPath();P.forEach(function(v,j){f[j?'lineTo':'moveTo']((c0+v[0])*q-mx,(r0+v[1])*q-my)});f.closePath();f.clip();f.drawImage(art,-mx,-my)}
    f.restore();}
  if(o<=.002){f.translate(cx,cy);f.scale(z0,z0);f.drawImage(art,-L/2,-L/2)}
  f.restore();
}
function draw(t){
  var d=Math.min(devicePixelRatio||1,1.5),w=c.clientWidth*d|0,h=c.clientHeight*d|0;
  if(c.width!==w||c.height!==h){c.width=fx.width=w;c.height=fx.height=h;gl.viewport(0,0,w,h)}
  t0=t0||t;var intro=still?0:Math.pow(1-Math.min(1,(t-t0)/2200),3);
  cur+=(scrollY-cur)*(still?1:.08);sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
  heat=Math.min(1,heat*.92+Math.abs(scrollY-last)*.01);last=scrollY;
  var box=intro_.getBoundingClientRect();
  if(box.bottom<0){requestAnimationFrame(draw);return}
  var goal=still?1:Math.max(0,Math.min(1,-box.top/Math.max(1,box.height-stage.clientHeight)));
  prog+=(goal-prog)*(still?1:.06);
  var p=prog,asp=w/h,q0=Math.max(0,Math.min(1,(.65-p)/.45)),open=q0*q0*(3-2*q0);
  var a=p*5+(still?0:t*.00012);
  var tx=-.42*open-.2+(still?0:sy*.25),ty=-.7*open-.15+(still?0:sx*.35);
  var px=0,py=0,sc=Math.min(.64,asp*.82);
  cap.style.opacity=Math.max(0,Math.min(1,(p-.67)/.1));cap.style.transform='translateY('+(1-+cap.style.opacity)*24+'px)';
  hint.style.opacity=p<.2?1:0;
  var xmas=col[0]>col[2],pal=xmas?[col,[1,.74,.2],[.1,.66,.36],[1,.74,.2]]:[col,[0,.8,1],[.45,.3,1],[0,.8,1]];
  gl.clearColor(0,0,0,0);gl.clear(16640);
  gl.uniform1f(U.asp,asp);gl.uniform1f(U.dk,1);gl.uniform1f(U.tm,still?0:t*.0022);
  gl.uniform2f(U.tilt,tx,ty);gl.uniform2f(U.pos,px,py);gl.uniform1f(U.s,sc);gl.uniform1f(U.br,open);
  G.forEach(function(g,i){var P=G[g[1]];g.a=P?-(P.a-g[2])*P[0]/g[0]+g[2]+Math.PI+Math.PI/g[0]:a;
    gl.bindBuffer(gl.ARRAY_BUFFER,g.m.b);gl.vertexAttribPointer(A,3,gl.FLOAT,false,36,0);gl.vertexAttribPointer(B,3,gl.FLOAT,false,36,12);gl.vertexAttribPointer(K,3,gl.FLOAT,false,36,24);
    gl.uniform3fv(U.col,pal[i]);gl.uniform1f(U.a,g.a);gl.uniform3f(U.off,g.x,g.y,g[3]*open);gl.drawArrays(gl.TRIANGLES,0,g.m.n)});
  /* faíscas no ponto de encaixe quando o cliente rola */
  f.clearRect(0,0,w,h);
  drawLogo(w,h,open,px,py,sc,1);
  if(!still&&heat>.08&&open<.35){var g=G[1+(Math.random()*3|0)],P=G[g[1]],
    X=(P.x+P[0]*R*Math.cos(g[2]))*sc,Y=(P.y+P[0]*R*Math.sin(g[2]))*sc,
    y1=Y*Math.cos(tx),z1=Y*Math.sin(tx),X2=X*Math.cos(ty)+z1*Math.sin(ty)+px,z2=-X*Math.sin(ty)+z1*Math.cos(ty)-4,
    ex=(1+X2*2.4/asp/-z2)*w/2,ey=(1-(y1+py)*2.4/-z2)*h/2;
    for(var n=0;n<heat*5;n++)sparks.push([ex,ey,(Math.random()-.5)*9*d,(Math.random()-.8)*8*d,1])}
  sparks=sparks.filter(function(q){return(q[4]-=.03)>0});f.lineWidth=2*d;
  sparks.forEach(function(q){q[0]+=q[2];q[1]+=q[3];q[3]+=.3*d;f.strokeStyle='rgba('+(xmas?'255,190,60,':dk?'120,210,255,':'0,102,255,')+q[4]+')';
    f.beginPath();f.moveTo(q[0],q[1]);f.lineTo(q[0]-q[2]*2,q[1]-q[3]*2);f.stroke()});
  requestAnimationFrame(draw);
}
if(col[0]>col[2])document.documentElement.classList.add('zx-natal');
requestAnimationFrame(draw);
})();
