'use strict';
(()=>{
const root=document.documentElement;
const $=q=>document.querySelector(q);
const all=q=>[...document.querySelectorAll(q)];
const languages=Array.from($('#lang').options,o=>o.value).filter(l=>l!=='auto');
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
const theme=$('#theme');
function applyTheme(){
  root.dataset.theme=theme.value;
  $('#themeLabel').textContent=theme.selectedOptions[0].textContent;
}
theme.value=['light','dark'].includes(root.dataset.theme)?root.dataset.theme:'system';
applyTheme();
theme.onchange=()=>{applyTheme();save('md-appearance',theme.value)};
$('#lang').onchange=event=>{
  const prefer=event.target.value;
  const browser=(navigator.languages||[navigator.language]).map(s=>s.toLowerCase().split('-')[0]).find(l=>languages.includes(l));
  const code=prefer==='auto'?(browser||'en'):prefer;
  save('md-'+root.dataset.site+'-lang',prefer);
  const peer=[['lanzarote-e-la-graciosa','lanzarote-and-la-graciosa'],['isole-non-visitate','unvisited-islands'],['vivrei-alle-canarie','living-in-the-canary-islands']].find(pair=>pair.includes(location.hash.slice(1)));
  const hash=peer?'#'+peer[code==='it'?0:1]:location.hash;
  location.href='../'+code+'/'+(location.pathname.split('/').pop()||'index.html')+location.search+hash;
};
const find=$('#find'),query=$('#query'),results=$('#results');
const clean=t=>t.toLocaleLowerCase(root.lang).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/['’\-]/g,' ');
function findMatches(){
  let terms=clean(query.value.trim()).split(/\s+/);
  results.replaceChildren();
  for(const [label,href,body] of window.catalog){
    const text=clean(label+' '+body);
    if(!terms.every(q=>text.includes(q)))continue;
    const i=Math.max(0,clean(body).indexOf(terms[0])-45);
    const a=document.createElement('a'),strong=document.createElement('strong'),sub=document.createElement('span');
    a.href=href;strong.textContent=label;sub.textContent=(i?'…':'')+body.slice(i,i+130).trim()+(i+130<body.length?'…':'');
    a.append(strong,sub);a.onclick=()=>find.close();results.append(a);
  }
  if(!results.children.length)results.textContent=results.dataset.empty;
  results.scrollTop=0;
}
$('#search').onclick=()=>{query.value='';findMatches();find.showModal();query.focus()};
query.oninput=findMatches;
query.onkeydown=e=>{if(e.key==='Enter'&&results.firstElementChild)results.firstElementChild.click()};
all('[data-close]').forEach(x=>x.onclick=()=>x.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d&&d.id==='find')d.close()}));
const photos=all('a[data-photo]'),viewer=$('#viewer');
let index=0;
function show(i){
  index=(i+photos.length)%photos.length;
  const item=photos[index],im=item.querySelector('img');
  $('#big').src=item.href;$('#big').alt=im.alt;
  $('#caption').textContent=item.dataset.photo;
  $('#num').textContent=item.dataset.label+'   ·   '+(index+1)+' / '+photos.length;
  $('#origin').hidden=!item.dataset.story;
  if(item.dataset.story)$('#origin').href=item.dataset.story;
}
if(photos.length){
  photos.forEach((a,i)=>a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();show(i);viewer.showModal();
  });
  $('#next').onclick=()=>show(index+1);
  $('#prev').onclick=()=>show(index-1);
  let p;
  viewer.addEventListener('touchstart',e=>{p=e.touches.length===1?e.touches[0]:null},{passive:true});
  viewer.addEventListener('touchend',e=>{if(!p||e.touches.length)return;const d=e.changedTouches[0].clientX-p.clientX;if(Math.abs(d)>65&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-p.clientY)*1.5)show(index+(d<0?1:-1));p=null},{passive:true});
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(viewer?.open){
    if(e.key==='ArrowRight')show(index+1);
    if(e.key==='ArrowLeft')show(index-1);
  }else if(!find.open&&e.key==='/'){e.preventDefault();$('#search').click()}
});
const filters=all('[data-filter]');
function filter(){
  const tag=location.hash.slice(1),selected=filters.find(f=>f.dataset.filter===tag)||filters[0];
  filters.forEach(f=>f.setAttribute('aria-pressed',String(f===selected)));
  all('[data-region]').forEach(v=>v.hidden=selected.dataset.filter!=='all'&&v.dataset.region!==selected.dataset.filter);
}
if(filters.length){
  filters.forEach(f=>f.onclick=()=>{
    try{history.replaceState(null,'',location.pathname+location.search+(f.dataset.filter==='all'?'':'#'+f.dataset.filter))}catch{location.hash=f.dataset.filter}
    filter();
  });
  filter();window.addEventListener('hashchange',filter);
}
const slides=all('.slide');
if(slides.length){
 let at=0;
 function move(n){at=(at+n+slides.length)%slides.length;slides.forEach((x,i)=>x.hidden=at!==i);$('#pos').textContent=String(at+1).padStart(2,'0')+' / 0'+slides.length}
 $('#ahead').onclick=()=>move(1);$('#behind').onclick=()=>move(-1);
}
})();
