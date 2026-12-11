/* Zox Code — engrenagens 3D no fundo (WebGL puro, segue a cor do tema) */
(function(){
var c=document.createElement('canvas');c.id='zx-gear';c.setAttribute('aria-hidden','true');
var gl=c.getContext('webgl',{alpha:true,antialias:true});if(!gl)return;
document.body.prepend(c);
var TAU=Math.PI*2;
function gear(N,R,spokes){
  var v=[],D=.14,H=.11;
  function tri(a,b,d){var u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],
    n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];[a,b,d].forEach(function(p){v.push(p[0],p[1],p[2],n[0],n[1],n[2])})}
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
  return{b:buf,n:v.length/6};
}
function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s}
var pr=gl.createProgram();
gl.attachShader(pr,sh(35633,'attribute vec3 p,n;uniform float a,s,asp;uniform vec2 off,tilt,pos;varying vec3 N,V;'+
'mat3 rz(float t){return mat3(cos(t),sin(t),0.,-sin(t),cos(t),0.,0.,0.,1.);}'+
'void main(){float x=tilt.x,y=tilt.y;mat3 T=mat3(cos(y),0.,-sin(y),0.,1.,0.,sin(y),0.,cos(y))*mat3(1.,0.,0.,0.,cos(x),sin(x),0.,-sin(x),cos(x));'+
'vec3 q=T*(rz(a)*p+vec3(off,0.))*s+vec3(pos,-4.);N=T*rz(a)*n;V=-q;gl_Position=vec4(q.x*2.4/asp,q.y*2.4,-1.02*q.z-.2,-q.z);}'));
gl.attachShader(pr,sh(35632,'precision mediump float;uniform vec3 col;uniform float dk;varying vec3 N,V;'+
'void main(){vec3 n=normalize(N),v=normalize(V),l=normalize(vec3(-.5,.7,.6));float d=max(dot(n,l),0.),'+
'sp=pow(max(dot(n,normalize(l+v)),0.),28.),f=pow(1.-abs(dot(n,v)),2.);'+
'vec3 metal=mix(vec3(.34,.38,.48),vec3(.09,.1,.13),dk);vec3 c=metal*(.55+.6*d)+col*(.22+.35*max(dot(n,vec3(.8,-.5,.2)),0.)+f*.9)+sp*.7;gl_FragColor=vec4(c,1.);}'));
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
var U={};['a','s','asp','off','tilt','pos','col','dk'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
var A=gl.getAttribLocation(pr,'p'),B=gl.getAttribLocation(pr,'n');gl.enableVertexAttribArray(A);gl.enableVertexAttribArray(B);
var big=gear(20,.93,6),small=gear(10,.465,5),col=[0,.4,1],dk=0;
function theme(){
  var h=getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim().slice(1);
  if(h.length===6)col=[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)/255});
  var m=getComputedStyle(document.body).backgroundColor.match(/\d+/g);
  var t=document.documentElement.getAttribute('data-theme');dk=t?+(t==='dark'):+(m&&+m[0]<128);
  c.style.opacity=dk?.6:.42;
}
new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});theme();
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,cur=scrollY;
function draw(t){
  var d=Math.min(devicePixelRatio||1,1.5),w=c.clientWidth*d|0,h=c.clientHeight*d|0;
  if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h)}
  cur+=(scrollY-cur)*(still?1:.08);
  var p=cur/Math.max(1,document.documentElement.scrollHeight-innerHeight),asp=w/h,wide=asp>1;
  var a=cur*.0032+(still?0:t*.00008);
  gl.clearColor(0,0,0,0);gl.clear(16640);
  gl.uniform1f(U.asp,asp);gl.uniform3fv(U.col,col);gl.uniform1f(U.dk,dk);
  gl.uniform2f(U.tilt,-.45+Math.sin(p*TAU)*.25,-.5+Math.sin(p*Math.PI*3)*.65);
  gl.uniform2f(U.pos,(wide?asp*.9:.35)*Math.cos(p*Math.PI*3),.1-Math.sin(p*TAU)*.35);
  gl.uniform1f(U.s,wide?1.2:.85);
  [[big,a,0,0],[small,-a*2+Math.PI/10,-1.129,-.82]].forEach(function(g){
    gl.bindBuffer(gl.ARRAY_BUFFER,g[0].b);gl.vertexAttribPointer(A,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(B,3,gl.FLOAT,false,24,12);
    gl.uniform1f(U.a,g[1]);gl.uniform2f(U.off,g[2],g[3]);gl.drawArrays(gl.TRIANGLES,0,g[0].n)});
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
})();
