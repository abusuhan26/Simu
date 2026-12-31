(()=>{const c=document.getElementById('particles'),x=c.getContext('2d'),P=CONFIG.palette,R=Math.random,
still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,dots=[],sparks=[],mode='dreamy',vel=0,last=scrollY,raf;
const make=i=>({x:R()*W,y:R()*H,r:i%3?.5+R()*1.5:3+R()*(i%2?8:21),p:R()*6,s:.1+R()*.35,c:[P.cyan,P.mist,P.ocean][i%3]});
function size(){W=c.width=innerWidth;H=c.height=innerHeight;fill()}
function fill(){const n=Math.round(CONFIG.particles[mode]*(W<768?CONFIG.particles.mobileFactor:1));dots=Array.from({length:n},(_,i)=>make(i))}
function dot(a,b,r,col,al){x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()}
function draw(t){x.clearRect(0,0,W,H);vel+=(scrollY-last-vel)*.08;last=scrollY;
 const dawn=Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-H));
 for(const d of dots){d.y-=d.s+vel*.04*d.s;d.x+=Math.sin(t/1800+d.p)*.2;if(d.y<-24)d.y=H+24;if(d.y>H+24)d.y=-24;
  d.r<3?dot(d.x,d.y,d.r*(1+dawn),dawn>.6?P.ink:P.mist,.35+.5*Math.abs(Math.sin(t/900+d.p))):dot(d.x,d.y,d.r,d.c,.14)}
 sparks=sparks.filter(s=>s.l>0);
 for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vy+=.03;s.l-=.02;dot(s.x,s.y,1.6,s.c,Math.max(0,s.l))}
 if(!still)raf=requestAnimationFrame(draw)}
function burst(a,b,n=48){if(still)return;for(let i=0;i<n;i++){const g=R()*6.28,v=1+R()*4;sparks.push({x:a,y:b,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1,c:[P.cyan,P.mist,P.ink][i%3]})}}
addEventListener('resize',()=>{if(innerWidth!==W)size();else H=c.height=innerHeight});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&mode!=='off'&&R()<.25)sparks.push({x:e.clientX,y:e.clientY,vx:R()-.5,vy:R()-.5,l:.7,c:P.mist})});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden)raf=requestAnimationFrame(draw)});
size();raf=requestAnimationFrame(draw);
window.FX={burst,setDensity(m){mode=m;fill();if(still)draw(0)}};
})();
