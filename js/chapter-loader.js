(()=>{const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
const HELP='This part could not load. Open the site through a local server: run "python3 -m http.server 8000" in the project folder (see README.md), then visit http://localhost:8000';
async function get(url){const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error(url);return r}
async function paragraphs(url){try{const t=await(await get(url)).text();return t.replace(/\r/g,'').trim().split(/\n\s*\n/).map(block=>{const p=el('p');block.split('\n').forEach((line,i)=>{if(i)p.append(el('br'));p.append(line)});return p})}catch(e){return[el('p','',HELP)]}}
window.loadChapters=async(onProgress)=>{const root=document.getElementById('chapters');root.textContent='';
 let data;try{data=await(await get('./content/chapters.json')).json()}catch(e){const s=el('section','chapter');s.append(el('p','',HELP));root.append(s);onProgress(1);return}
 const total=1+data.chapters.reduce((n,c)=>n+c.texts.length+c.photos.length+(c.quote?1:0),0);let done=0;
 const tick=v=>{onProgress(++done/total);return v};
 const jobs=[paragraphs(data.heroSubtitle).then(p=>{document.getElementById('hero-subtitle').replaceChildren(...p);tick()})];
 data.chapters.forEach(ch=>{const s=el('section','chapter layout-'+ch.layout),body=el('div');s.id=ch.id;body.style.display='grid';body.style.gap='32px';
  s.append(el('h3','',ch.title));
  if(ch.photos.length){const g=el('div','photos');ch.photos.forEach(ph=>{const w=el('div','float'),b=el('button','photo'),img=el('img');img.width=ph.width;img.height=ph.height;img.alt=ph.alt;
   jobs.push(new Promise(r=>{img.onload=img.onerror=()=>r(tick())}));img.src=ph.src;b.append(img);w.append(b);g.append(w)});body.append(g)}
  const text=el('div','chapter-text'),slots=ch.texts.map(()=>el('div','chapter-text'));text.append(...slots);body.append(text);
  ch.texts.forEach((u,i)=>jobs.push(paragraphs(u).then(p=>{slots[i].append(...p);tick()})));
  if(ch.quote){const q=el('blockquote','quote');body.append(q);jobs.push(paragraphs(ch.quote).then(p=>{q.append(...p);tick()}))}
  const t=el('button','pill-btn toggle','Close Chapter');t.onclick=()=>{body.hidden=!body.hidden;body.style.display=body.hidden?'none':'grid';t.textContent=body.hidden?'Re-open Chapter':'Close Chapter';window.ScrollTrigger&&ScrollTrigger.refresh()};
  s.append(body,t);root.append(s)});
 await Promise.all(jobs)};
})();
