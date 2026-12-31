(async()=>{const gate=document.getElementById('gate'),C=CONFIG;
function countdown(){const end=new Date(C.TARGET_DATETIME_IST);if(!C.COUNTDOWN_ENABLED||Date.now()>=end)return;
 return new Promise(done=>{gate.hidden=false;const tick=()=>{const s=Math.ceil((end-Date.now())/1000);if(s<=0){clearInterval(id);gate.hidden=true;done();return}gate.textContent=`${Math.floor(s/3600)}h ${Math.floor(s/60)%60}m ${s%60}s until 2027`};const id=setInterval(tick,1000);tick()})}
function pin(){if(!C.SOFT_PIN_ENABLED)return;
 return new Promise(done=>{gate.hidden=false;gate.innerHTML='<p></p><input type="password" inputmode="numeric" aria-label="PIN"><button class="btn">Open</button>';const [h,i,b]=gate.children;h.textContent=C.SOFT_PIN_HINT;b.onclick=()=>{if(i.value===C.SOFT_PIN_CODE){gate.hidden=true;done()}else{i.value='';h.textContent='Try again. '+C.SOFT_PIN_HINT}}})}
await countdown();await pin();
let report=()=>{},value=0;
const promise=loadChapters(v=>{value=v;report(v)});
const ready={promise,progress(fn){report=fn;fn(value)}};
const intro=Intro.play(ready);
initHero();initInteractions();
window.replayIntro=()=>{scrollTo({top:0,behavior:'instant'});Intro.play(ready)};
document.getElementById('replay-btn').onclick=replayIntro;
await Promise.all([promise,intro]);
initScroll();
})();
