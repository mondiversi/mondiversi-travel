/* Mondiversi · 14 calendar days, unaffected by reading history. */
(() => {
  'use strict';
  const config={"id":"travel","projects":{"travel":{"root":"https://travels.mondiversi.me/","items":[],"view":"journal","edition":"2027-01-01","revisions":{"canarie.html":"2026-02-25","tenerife.html":"2026-01-12","roma-matera-san-marino.html":"2026-01-31","lipari.html":"2025-11-29","lanzarote-la-graciosa.html":"2025-12-25","gran-canaria.html":"2026-01-05","fuerteventura.html":"2026-01-07","tremiti.html":"2025-11-29","mediterraneo.html":"2025-12-02"}}},"labels":{"it":["Novità","Pubblicato","Ultimo aggiornamento"],"en":["What’s new","Published","Last updated"],"ar":["الجديد","تاريخ النشر","آخر تحديث"],"de":["Neuigkeiten","Veröffentlicht","Zuletzt aktualisiert"],"el":["Τι νέο υπάρχει","Δημοσίευση","Τελευταία ενημέρωση"],"es":["Novedades","Publicado","Última actualización"],"fa":["تازه‌ها","تاریخ انتشار","آخرین به‌روزرسانی"],"fr":["Nouveautés","Publié","Dernière mise à jour"],"he":["מה חדש","תאריך פרסום","עדכון אחרון"],"hi":["नया क्या है","प्रकाशन की तारीख","अंतिम अपडेट"],"id":["Terbaru","Diterbitkan","Terakhir diperbarui"],"ja":["新着情報","公開日","最終更新日"],"ko":["새 소식","게시일","최종 업데이트"],"nl":["Nieuw","Gepubliceerd","Laatst bijgewerkt"],"pl":["Nowości","Data publikacji","Ostatnia aktualizacja"],"pt":["Novidades","Publicado","Última atualização"],"ru":["Что нового","Опубликовано","Последнее обновление"],"sw":["Mapya","Imechapishwa","Sasisho la mwisho"],"tr":["Yenilikler","Yayımlanma tarihi","Son güncelleme"],"zh":["最新动态","发布","最后更新"]},"resources":{"selector":"#main .banner .lead","urls":{"it":"https://www.youtube.com/playlist?list=PL50ZWz7r69iapVGhH5tEVX2ojIcZJxSsb","en":"https://www.youtube.com/playlist?list=PLbU5XmyrY_f0"},"labels":{"it":"Guarda i video","en":"Watch videos","de":"Videos ansehen","es":"Ver vídeos","fr":"Voir les vidéos","pt":"Ver vídeos","nl":"Video’s bekijken","pl":"Obejrzyj filmy","ru":"Смотреть видео","el":"Δείτε τα βίντεο","tr":"Videoları izle","ar":"شاهد الفيديوهات","fa":"تماشای ویدیوها","he":"לצפייה בסרטונים","hi":"वीडियो देखें","id":"Tonton video","sw":"Tazama video","ja":"動画を見る","ko":"동영상 보기","zh":"观看视频"}}};
  const root=document.documentElement;
  const mode=config.id, site=mode==='web', spec=config.projects[mode];
  const find=(sel,from=document)=>from.querySelector(sel);
  const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
  const language=()=>config.labels[root.lang.split('-')[0]]?root.lang.split('-')[0]:'en';
  // The project edition is independent of article dates, visits and stylesheet changes.
  const narrow=matchMedia('(max-width: 760px)');
  const datesByLocale=new Map();
  function edition(host,project,l,compact=false){
    const iso=project.edition||project.published;
    if(!host||!iso)return;
    let node=find(':scope > time.md-edition',host);
    if(!node){
      node=el('time','md-edition');
      node.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 2.8v4.4m9-4.4v4.4M3 10h18M8 15h2m4 0h2"/></svg><span></span><bdi></bdi>';
      host.append(node);
    }
    const key=l+'/'+iso+'/'+compact;
    if(node.dataset.format===key)return;
    if(!datesByLocale.has(key)){
      const options={year:'numeric',month:compact?'short':'long',day:'numeric',calendar:'gregory',timeZone:'UTC'};
      datesByLocale.set(key,new Intl.DateTimeFormat(l,options).format(new Date(iso+'T12:00:00Z')));
    }
    const text=datesByLocale.get(key),label=config.labels[l][2];
    node.dateTime=iso;node.lang=l;node.dataset.format=key;
    node.dir=['ar','fa','he'].includes(l)?'rtl':'ltr';
    node.title=label+' · '+text;
    node.setAttribute('aria-label',node.title);
    node.children[1].textContent=label;
    node.lastChild.textContent=text;
  }
  function projectHeader(l){
    const inner=find('body>header .mv-bar')||find('body>header:has(.toptools)');
    if(!inner)return;
    const brand=find('.mv-home,.brand',inner),title=find('.mv-title,.coursename',inner);
    if(!brand||!title)return;
    let stack=find('.md-project',inner);
    if(!stack){
      stack=el('div','md-project');
      title.before(stack);stack.append(title);
    }
    if(!find('strong',brand)&&!find('.md-wordmark',brand)){
      const name=[...brand.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
      if(name){
        const span=el('span','md-wordmark');span.textContent=name.textContent.trim();name.replaceWith(span);
      }
    }
    const small=narrow.matches;
    const host=small?brand:stack;
    const old=find('time.md-edition',small?stack:brand);
    if(old)host.append(old);
    edition(host,spec,l,small);
  }
  const badge=(host,href,word,label)=>{
    let a=find('a.md-news',host);
    if(!a){
      a=el('a','md-news');
      a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 1c1.9 7.1 3.8 9.1 10 11-6.2 1.7-8.1 3.9-10 11C8.4 15.9 6.4 13.7 0 12 6.4 10.1 8.4 8.1 10 1ZM20 0l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/></svg><span></span>';
      host.append(a);
    }
    if(a.href!==href)a.href=href;
    a.title=label;a.setAttribute('aria-label',label);
    if(a.lastChild.textContent!==word)a.lastChild.textContent=word;
    if(site){a.target='_blank';a.rel='noopener noreferrer'}
  };
  function spark(node,primary,word){
    if(!node||find(':scope > .md-spark',node))return;
    if(primary!==null)node.classList.add('md-changed');
    if(primary)node.classList.add('md-latest');
    const mark=el('i','md-spark');
    mark.title=word;mark.setAttribute('role','img');mark.setAttribute('aria-label',word);
    node.append(mark);
  }
  // Use the source date when known. A project edition is never a page revision.
  function dates(heading,key,l,sourceDate,sourceRevision,bylineTime=null){
    const publication=sourceDate||spec.publications?.[key]||spec.published;
    const revision=[sourceRevision,spec.revisions?.[key]].filter(Boolean).sort().pop();
    if(!heading||!publication)return;
    const token=[publication,revision,l].join('/');
    const existing=bylineTime?null:heading.nextElementSibling;
    if(existing?.classList.contains('md-dates')){
      if(existing.dataset.key===token)return;
      if(!existing.dataset.key){
        // Keep pre-rendered dates and the page's typography when already current.
        const times=existing.querySelectorAll('time[datetime]');
        if(times[0]?.dateTime===publication&&times[1]?.dateTime===(revision>publication?revision:undefined))return;
      }
      existing.remove();
    }
    const meta=el(bylineTime?'span':'div','md-dates');meta.dataset.key=token;
    for(const [i,d]of [[1,publication],[2,revision]]){
      if(!d||i===2&&d<=publication)continue;
      const item=el('span','md-date'),time=document.createElement('time');
      time.dir='auto';time.dateTime=d;time.textContent=d;item.append(config.labels[l][i]+' ',time);meta.append(item);
    }
    if(bylineTime)bylineTime.replaceWith(meta);
    else heading.after(meta);
  }
  const dated=new WeakSet();
  function localDates(l){
    for(const time of document.querySelectorAll('.md-date time[datetime]')){
      if(dated.has(time))continue;
      dated.add(time);
      time.textContent=new Intl.DateTimeFormat(l,{day:'numeric',month:'long',year:'numeric',calendar:'gregory',timeZone:'UTC'}).format(new Date(time.dateTime+'T12:00:00Z'));
    }
  }
  // Compare calendar dates, independently of daylight saving changes.
  function isRecent(project){
    if(!project.items.length)return false;
    const now=new Date();
    const day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    const age=(day-Date.parse((project.edition||project.published)+'T00:00:00Z'))/86400000;
    return age>=0 && age<14;
  }
  function clearNews(host){
    host.querySelectorAll('.md-news,.md-spark,.md-news-mini').forEach(n=>n.remove());
    host.querySelectorAll('.md-changed,.md-latest').forEach(n=>n.classList.remove('md-changed','md-latest'));
  }
  function midnight(){
    const now=new Date(), next=new Date(now);
    next.setHours(24,0,0,0);
    setTimeout(()=>{sync();midnight()},next.getTime()-now.getTime()+50);
  }
  // Bind a single resource to each course landing page, including client-side navigation.
  function resources(l){
    const data=config.resources;
    if(!data)return;
    const target=find(data.selector);
    if(!target)return;
    const lang=l==='it'?'it':'en';
    const link=(href,text,style='')=>{
      const a=el('a',style);a.href=href;a.textContent=text;return a;
    };
    let a=find('.md-watch',mode==='assimil'?target.parentElement:target);
    if(!a){
      a=link('','','md-watch');
      a.rel='noopener noreferrer';a.target='_blank';
      a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.7a1 1 0 0 1 1.5-.85l12 7.3a1 1 0 0 1 0 1.7l-12 7.3A1 1 0 0 1 7 19.3Z"/></svg><span></span>';
      if(mode==='assimil')target.after(a);
      else target.append(a);
    }
    const label=data.labels[l]||data.labels.en;
    if(a.lastChild.textContent!==label)a.lastChild.textContent=label;
    a.hreflang=lang;a.href=data.urls[lang];
    if(mode!=='gold')return;
    const hero=target.closest('.hero');
    if(!hero||hero.nextElementSibling?.dataset.story===l)return;
    const [title,excerpt,earlier]=data.story[l]||data.story.en;
    const section=el('section','md-story');section.dataset.story=l;
    const header=el('h2',''),p=el('p','');
    header.append(link(l+'/how-i-rediscovered-gold.html',title));
    p.textContent=excerpt;
    section.append(header,p,link(l+'/when-gold-seemed-only-for-the-rich.html',earlier));
    if(hero.nextElementSibling?.dataset.story)hero.nextElementSibling.remove();
    hero.after(section);
  }

  function sync(){
    const l=language(),word=config.labels[l][0];
    if(site){
      for(const [id,p]of Object.entries(config.projects)){
        const card=find('.featured-'+id),head=card&&find('.featured-card-top',card);
        if(!card)continue;
        edition(head||card,p,l);
        if(!isRecent(p)){
          clearNews(card);
          if(card.hasAttribute('data-news-base')){
            card.href=new URL((p.language||l)+'/index.html',p.root).href;
            card.removeAttribute('data-news-base');
          }
          continue;
        }
        const dest=new URL((p.language||l)+'/'+p.items[0],p.root).href;
        const name=find('.featured-name',card)?.textContent||'';
        if(head)badge(head,dest,word,word+' · '+name);
        else if(card.matches('a')){
          const kind=find('.featured-kind',card);
          if(!kind)continue;
          let b=find('.md-news-mini',kind);
          if(!b){b=el('span','md-news-mini');kind.append(b)}
          if(b.textContent!==word)b.textContent=word;
          if(card.href!==dest){
            card.dataset.newsBase=card.href;
            card.href=dest;
          }
        }
      }
      return;
    }
    projectHeader(l);
    resources(l);
    const base=location.protocol==='file:'?new URL(mode==='gold'?'./':(location.pathname.match(/\/[a-z]{2}\/[^/]*$/)?'../':'./'),document.baseURI):new URL(spec.root,location);
    if(location.protocol!=='file:'&&base.origin!==location.origin){
      base.protocol=location.protocol;base.host=location.host;
    }
    const activeItems=isRecent(spec)?spec.items:[];
    if(!activeItems.length)clearNews(document);
    const links=activeItems.map(item=>new URL((spec.language||l)+'/'+item,base).href);
    if(links.length){
      const host=find('header .mv-tools')||find('header .toptools');
      if(host)badge(host,links[0],word,word);
      const parts=activeItems.map(s=>s.split('#')[0].split('/').pop());
      if(mode==='gold'&&Object.values(window.ORO?.pages||{}).some(p=>p.manual&&parts.includes(p.slug+'.html'))){
        spark(find('#nav a[data-go="manuale"]'),true,word);
      }
      document.querySelectorAll('#side nav a[href],.cardlist a[href],#nav a[href],.listingGrid a[href],#catalog a[href],a.tripCard,article.card a.cover').forEach(a=>{
        const route=a.dataset.go||'';
        const leaf=route.startsWith('lezione/')?route.split('/')[1]+'.html':new URL(a.href,document.baseURI).pathname.split('/').pop();
        const i=parts.indexOf(leaf);
        if(i<0)return;
        if(a.matches('a.cover')&&a.closest('.card')?.querySelector('.cardlist'))return;
        spark(a.matches('a.cover')?a.closest('.card'):a,i===0,word);
        spark(a.closest('details')?.querySelector('summary')||a.closest('.mod')?.querySelector('.modrow a'),null,word);
      });
      if(spec.view==='notes'){
        links.forEach((url,i)=>{
          const id=new URL(url).hash.slice(1);
          if(id)spark(document.getElementById(id),i===0,word);
        });
      }
      if(spec.view==='chapters')parts.forEach((slug,i)=>{
        const id=slug.match(/^lesson-(\d+)/)?.[1];
        if(id)spark(find('#nav [data-ch="'+(Number(id)-1)+'"]'),i===0,word);
      });
    }
    const heading=find('main h1')||find('#content h1');
    const page=location.pathname.split('/').pop()||'index.html';
    if(mode==='gold'){
      const active=find('#nav .subnav .active[data-go]');
      const slug=active?.dataset.go.split('/')[1]||page.replace(/\.html$/,'');
      const info=Object.values(window.ORO?.pages||{}).find(p=>p.slug===slug);
      if(info&&heading?.closest('article')&&heading.textContent.trim()===info.title.trim()){
        const key=slug+'.html';
        dates(heading,key,l,info.date,info.revised||info.mod);
        const legacy=find('.sourcedate',heading.closest('article'));
        if(legacy&&info.date&&(info.revised||info.mod||spec.revisions?.[key])){
          if(info.context&&legacy.textContent!==info.context)legacy.textContent=info.context;
          if(!info.context)legacy.hidden=true;
        }
      }
    }else if(spec.view==='journal'){
      const time=find('.byline > time[datetime]');
      if(time)dates(heading,page,l,time.dateTime,null,time);
    }else if(spec.view==='chapters'){
      const ch=find('#nav [data-ch][aria-current=page]')?.dataset.ch;
      let key=page;
      if(ch!=null&&Number(ch)>=-1){
        const prefix='lesson-'+String(Number(ch)+1).padStart(2,'0')+'-';
        // An unmodified chapter must not inherit the introduction's revision.
        key=Object.keys({...spec.publications,...spec.revisions}).find(item=>item.startsWith(prefix))||prefix;
      }
      dates(heading,key,l);
    }else if(heading){
      const meta=heading.nextElementSibling;
      if(meta?.matches('.md-dates:not([data-key])')){
        const times=meta.querySelectorAll('time[datetime]');
        dates(heading,page,l,times[0]?.dateTime,times[1]?.dateTime);
      }else if(page==='index.html'||heading.closest('article.reader')||spec.publications?.[page]){
        dates(heading,page,l);
      }
    }
    localDates(l);
  }
  function start(){
    sync();
    midnight();
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
    if(mode==='economy'&&!history.state?.['economy.sidebar.v1']&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
      const rail=find('#side'),active=find('#side a.md-latest[aria-current="page"]');
      if(rail&&active&&rail.clientHeight){
        const pos=active.getBoundingClientRect().top-rail.getBoundingClientRect().top;
        if(pos>rail.clientHeight-active.offsetHeight)rail.scrollTop+=pos-rail.clientHeight/2;
      }
    }
    const observer=new MutationObserver(sync);
    observer.observe(root,{attributes:true,attributeFilter:['lang']});
    const dynamic=site?'#featured-home':mode==='gold'?'#nav,#main,header':spec.view==='chapters'?'#nav,#content,header':'header';
    for(const node of document.querySelectorAll(dynamic))
      observer.observe(node,{childList:true,subtree:site||node.id==='content'||node.id==='main'||node.tagName==='HEADER'});
    window.addEventListener('pageshow',sync);
    window.addEventListener('hashchange',sync);
    if(!site)narrow.addEventListener('change',sync);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
