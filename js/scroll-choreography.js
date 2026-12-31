window.initScroll=()=>{const P=CONFIG.palette,sky=document.getElementById('sky'),chs=[...document.querySelectorAll('.chapter')],dots=document.getElementById('dots'),
still=matchMedia('(prefers-reduced-motion: reduce)').matches;
dots.textContent='';chs.forEach((c,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Chapter '+(i+1));b.onclick=()=>c.scrollIntoView();dots.append(b)});
const stops=[P.abyss,P.slate,P.steel,P.ocean,P.cyan],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),
mix=p=>{const n=p*(stops.length-1),i=Math.min(stops.length-2,n|0),a=rgb(stops[i]),b=rgb(stops[i+1]);return`rgb(${a.map((v,k)=>Math.round(v+(b[k]-v)*(n-i)))})`};
const update=()=>{const p=Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight));
 sky.style.background=`radial-gradient(ellipse at 50% 110%,${p>.8?P.mist:P.steel} 0,transparent ${24+p*32}%),${mix(p)}`;
 document.getElementById('progress').style.width=p*100+'%';document.body.classList.toggle('dawn',p>.55);
 let cur=0;chs.forEach((c,i)=>{if(c.getBoundingClientRect().top<innerHeight*.6)cur=i});
 const two=n=>String(n).padStart(2,'0');document.getElementById('counter').textContent=two(cur+1)+' / '+two(chs.length);
 [...dots.children].forEach((d,i)=>d.classList.toggle('active',i===cur))};
addEventListener('scroll',update,{passive:true});update();
if(still||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
chs.forEach(c=>{const tl=gsap.timeline({scrollTrigger:{trigger:c,start:'top 85%',once:true},onComplete:()=>c.classList.add('opened')});
 tl.from(c,{y:64,scale:.94,rotationX:10,opacity:0,duration:1.2,ease:'power3.out'})
 .from(c.querySelectorAll('p'),{y:20,opacity:0,filter:'blur(4px)',stagger:.16,duration:.8},.4);
 const ph=c.querySelectorAll('.float');ph.forEach((f,i)=>gsap.fromTo(f,{y:i%2?32:16,rotation:ph.length>1?(i%2?2:-2):0},{y:0,rotation:0,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'center center',scrub:1.1}}))});
ScrollTrigger.refresh()};
