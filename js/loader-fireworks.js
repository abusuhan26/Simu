(()=>{const $=id=>document.getElementById(id),loader=$('loader'),c=$('fw-canvas'),x=c.getContext('2d'),P=CONFIG.palette,F=CONFIG.fireworks,R=Math.random,
cols=[P.cyan,P.mist,P.ocean,P.steel,P.ink],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,rockets=[],sparks=[],rings=[],embers=[],flash=0,raf,next=0,timers=[];
function size(){const d=Math.min(2,devicePixelRatio);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
function launch(tx){const a=tx??W*(.15+R()*.7);rockets.push({x:a,y:H,vx:(R()-.5)*1.5,vy:-Math.sqrt(2*.12*H*(.55+R()*.3))})}
function explode(a,b){const type=R()*3|0,col=cols[R()*3|0],n=W<768?F.sparksPerBurst*.6:F.sparksPerBurst;
 for(let i=0;i<n;i++){const g=i/n*6.283,v=type===1?4:1+R()*4;sparks.push({x:a,y:b,vx:Math.cos(g)*v,vy:Math.sin(g)*v,l:1,f:type===2?.007:.014,c:i%9?col:P.ink,crackle:i%14===0})}
 rings.push({x:a,y:b,r:8,l:.5,c:col});flash=.14}
function dot(a,b,r,col,al){x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()}
function frame(t){x.globalCompositeOperation='source-over';x.globalAlpha=.22;x.fillStyle=P.abyss;x.fillRect(0,0,W,H);
 x.globalCompositeOperation='lighter';
 if(flash>.005){x.globalAlpha=flash*.3;x.fillStyle=P.ocean;x.fillRect(0,0,W,H);flash*=.9}
 if(t>next){launch();next=t+F.launchEvery}
 if(embers.length<30)embers.push({x:R()*W,y:H,s:.3+R(),r:R()*1.5});
 embers=embers.filter(e=>e.y>0);for(const e of embers){e.y-=e.s;dot(e.x+Math.sin(e.y/40)*8,e.y,e.r,P.mist,.5)}
 rockets=rockets.filter(r=>{r.x+=r.vx;r.y+=r.vy;r.vy+=.12;dot(r.x,r.y,2,P.ink,1);dot(r.x-r.vx*2,r.y-r.vy*2,1.5,P.cyan,.6);if(r.vy>=0){explode(r.x,r.y);return false}return true});
 sparks=sparks.filter(s=>s.l>0);
 for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vx*=.965;s.vy=s.vy*.965+.045;s.l-=s.f;dot(s.x,s.y,1.8,s.c,Math.max(0,s.l));
  if(s.crackle&&s.l<.35&&R()<.3)dot(s.x+R()*12-6,s.y+R()*12-6,1,P.ink,.9)}
 rings=rings.filter(g=>g.l>0);for(const g of rings){g.r+=5;g.l-=.02;x.globalAlpha=Math.max(0,g.l*.4);x.strokeStyle=g.c;x.beginPath();x.arc(g.x,g.y,g.r,0,7);x.stroke()}
 raf=requestAnimationFrame(frame)}
function stop(){cancelAnimationFrame(raf);timers.forEach(clearTimeout)}
function play(ready){return new Promise(done=>{
 stop();loader.classList.remove('done','reveal');document.body.style.overflow='hidden';
 const enter=$('enter-btn'),skip=$('skip-btn'),bar=$('load-bar');enter.hidden=skip.hidden=true;
 rockets=[];sparks=[];rings=[];size();
 if(!still){raf=requestAnimationFrame(frame);timers=[setTimeout(()=>launch(W/2),600)]}
 timers.push(setTimeout(()=>loader.classList.add('reveal'),still?0:1600),setTimeout(()=>skip.hidden=false,F.skipAfter));
 const min=new Promise(r=>timers.push(setTimeout(r,still?500:F.minDuration)));
 ready.progress(p=>bar.style.width=p*100+'%');
 Promise.all([ready.promise,min]).then(()=>enter.hidden=false);
 const close=()=>{loader.classList.add('done');document.body.style.overflow='';timers.push(setTimeout(stop,1200));done()};
 enter.onclick=skip.onclick=close})}
addEventListener('resize',size);
window.Intro={play};
})();
