
const $=s=>document.querySelector(s);const $$=s=>Array.from(document.querySelectorAll(s));const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress=$('#progress'),topbar=$('#topbar'),story=$('.story'),ss=$('#storySticky'),storyTitle=$('#storyTitle'),storyText=$('#storyText'),storyNum=$('#storyNum'),storyPhoto1=$('#storyPhoto1'),storyPhoto2=$('#storyPhoto2'),storyBar=$('#storyBar'),shutter=$('#storyShutter');
const chapters=[{n:'01 / 03 — LA PETITE ENFANCE',t:'Chaque enfant.<em>Chaque attention.</em>',d:"La qualité d'accueil se construit dans les gestes du quotidien, les repères et la relation de confiance."},{n:'02 / 03 — LES PROFESSIONNELS',t:'Chaque équipe.<em>Des ressources.</em>',d:'Reconnaître les pratiques qui fonctionnent, accompagner les difficultés et soutenir les équipes sans les juger.'},{n:'03 / 03 — LES FAMILLES',t:'Chaque famille.<em>Un lien.</em>',d:"Partager les informations essentielles et mieux comprendre le quotidien de l'enfant, pour avancer ensemble."}];
let currentChapter=-1;function tick(){const y=window.scrollY,den=document.documentElement.scrollHeight-innerHeight;progress.style.width=(100*y/Math.max(den,1))+'%';topbar.classList.toggle('scrolled',y>40);const r=story.getBoundingClientRect();const length=Math.max(1,r.height-innerHeight);const pct=Math.min(1,Math.max(0,-r.top/length));const chap=Math.min(2,Math.floor(pct*2.99));if(chap!==currentChapter){currentChapter=chap;storyNum.textContent=chapters[chap].n;storyTitle.innerHTML=chapters[chap].t;storyText.textContent=chapters[chap].d;}storyPhoto2.style.opacity=Math.max(0,Math.min(1,(pct-.30)*2.9));const zoom=1.08+pct*.12;storyPhoto1.style.transform=`scale(${zoom})`;storyPhoto2.style.transform=`scale(${zoom})`;storyBar.style.transform=`scaleX(${pct})`;shutter.style.transform=`translateX(${(-115+pct*450)}%)`;}let raf=false;window.addEventListener('scroll',()=>{if(!raf){raf=true;requestAnimationFrame(()=>{tick();raf=false})}},{passive:true});tick();
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.09});$$('.reveal').forEach(el=>io.observe(el));
const demo={parents:{k:'PARCOURS 01 · ESPACE FAMILLES',t:'Le lien.<br><em>Au quotidien.</em>',d:"Informations partagées, carnet de vie, transmissions, ressources pour les parents : une vision accessible du quotidien de l'enfant.",tags:['Parentalité','Échanges','Chemin de vie'],hello:'BONJOUR, CAMILLE',heading:'Aujourd’hui avec Lou',items:[['Transmission de la journée','Des repères utiles, au même endroit','À consulter'],['Chemin de vie','Moments partagés et souvenirs','Ouvrir'],['Un message à retrouver','Échanges parents–professionnels','Nouveau']]},pro:{k:'PARCOURS 02 · SAFELY PRO',t:'Une équipe.<br><em>Mieux soutenue.</em>',d:'Transmissions, pointages, dossiers enfants, organisation et outils liés à la bientraitance : réunir les repères du quotidien professionnel.',tags:['Pointages','Transmissions','Dossiers'],hello:'TABLEAU DE BORD PROFESSIONNEL',heading:'Vue du jour',items:[['Arrivées et départs','Heures notées, validées par les parents','À valider'],['Transmission du jour','Informations du quotidien de l’enfant','Rédiger'],['Dossier enfant','Documents et suivi','Ouvrir']]},org:{k:'PARCOURS 03 · ORGANISATION',t:'Moins de dispersion.<br><em>Plus de clarté.</em>',d:'Un espace pour organiser les tâches, les rappels, les documents et les informations utiles aux familles comme aux équipes.',tags:['Tâches','Documents','Rappels'],hello:'ESPACE ORGANISATION',heading:'Mes repères',items:[['Tâches du jour','Répartition et suivi au quotidien','2 actions'],['Documents utiles','Retrouver une information importante','Ouvrir'],['Rappels','Les échéances au même endroit','Consulter']]}};
$$('[data-demo]').forEach(button=>button.addEventListener('click',()=>{const d=demo[button.dataset.demo];$$('[data-demo]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-selected',String(b===button))});$('#demoKicker').textContent=d.k;$('#demoTitle').innerHTML=d.t;$('#demoText').textContent=d.d;$('#demoChips').innerHTML=d.tags.map(s=>'<span>'+s+'</span>').join('');$('#appKicker').textContent=d.hello;$('#appHeading').textContent=d.heading;$('#appItems').innerHTML=d.items.map(item=>`<div class="app-card"><div><strong>${item[0]}</strong><div>${item[1]}</div></div><span>${item[2]}</span></div>`).join('')}));
const before=$('#beforeFilm'),bb=$('#beforeButton'),ab=$('#afterButton');function setBefore(v){before.classList.toggle('active',v);bb.classList.toggle('active',v);ab.classList.toggle('active',!v)}bb.addEventListener('click',()=>setBefore(true));ab.addEventListener('click',()=>setBefore(false));
$('#navmenu').addEventListener('click',()=>{const btn=$('#navmenu'),n=$('#topnav');const expanded=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!expanded));n.classList.toggle('open',!expanded)});$$('#topnav a').forEach(a=>a.addEventListener('click',()=>{$('#topnav').classList.remove('open');$('#navmenu').setAttribute('aria-expanded','false')}));
if(reduce){$$('video').forEach(v=>{v.pause();v.removeAttribute('autoplay')})}else{document.addEventListener('visibilitychange',()=>{$$('video').forEach(v=>{if(!v.src)return;document.hidden?v.pause():(document.documentElement.classList.contains('pause-motion')||v.play().catch(()=>{}))})})}


(function(){
  const allVideos=[...document.querySelectorAll('video')];
  const toggle=document.getElementById('motion-toggle');
  const mediaQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused=mediaQuery.matches;
  function setPaused(value){
    paused=value;
    document.documentElement.classList.toggle('pause-motion',paused);
    allVideos.forEach(v=>{if(paused){v.pause();}else if(v.src){const p=v.play();if(p&&typeof p.catch==='function')p.catch(()=>{});}});
    toggle.setAttribute('aria-pressed',String(paused));
    toggle.textContent=paused?'Reprendre les animations':'Mettre les animations en pause';
  }
  toggle.addEventListener('click',()=>setPaused(!paused));
  setPaused(paused);
  if(typeof mediaQuery.addEventListener==='function')mediaQuery.addEventListener('change',e=>setPaused(e.matches));
})();

/* Médias (images et vidéos générées par IA) chargés après le texte pour un affichage plus rapide. */
(function(){
  const re=/data:([a-z]+[/][a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)/g;
  function toBlobUrl(mime,b64){const bin=atob(b64);const len=bin.length;const bytes=new Uint8Array(len);for(let i=0;i<len;i++)bytes[i]=bin.charCodeAt(i);return URL.createObjectURL(new Blob([bytes],{type:mime}))}
  fetch('/assets/media-source.html',{cache:'force-cache'}).then(r=>r.ok?r.text():Promise.reject(r.status)).then(text=>{
    const media=[];let m;while((m=re.exec(text))!==null)media.push({mime:m[1],b64:m[2]});
    const uri=i=>media[i]?'data:'+media[i].mime+';base64,'+media[i].b64:'';
    document.querySelectorAll('[data-bg]').forEach(el=>{const u=uri(+el.dataset.bg);if(u)el.style.backgroundImage="url('"+u+"')"});
    document.querySelectorAll('img[data-media]').forEach(el=>{const u=uri(+el.dataset.media);if(u)el.src=u});
    const pausedNow=()=>document.documentElement.classList.contains('pause-motion')||reduce;
    document.querySelectorAll('video[data-media]').forEach(v=>{
      const p=uri(+v.dataset.poster);if(p)v.poster=p;
      const item=media[+v.dataset.media];if(!item)return;
      if(pausedNow())v.removeAttribute('autoplay');
      v.src=toBlobUrl(item.mime,item.b64);
      if(!pausedNow()){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}
    });
  }).catch(()=>{});
})();
