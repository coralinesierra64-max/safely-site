/* Safely multilingual display. Offline pretranslated content, no tracking or external scripts. */
(() => {
 'use strict';
 const supported=['fr','en','es'];
 const textOrigin=new WeakMap(),textLast=new WeakMap(),attributeOrigin=new WeakMap(),attributeLast=new WeakMap();
 const normalize=s=>String(s||'').replace(/\s+/g,' ').trim();
 const chosen=(new URL(location.href)).searchParams.get('lang');
 let lang=supported.includes(chosen)?chosen:(()=>{try{return localStorage.getItem('safely.site.lang')||'fr'}catch{return'fr'}})();
 if(!supported.includes(lang))lang='fr';
 let translations={en:{},es:{}};
 let loaded=false,scheduled=false;
 const selector=document.querySelector('#safely-language-select');
 const languageLabel={fr:'Langue',en:'Language',es:'Idioma'};
 const languageAria={fr:'Langue du site',en:'Website language',es:'Idioma del sitio'};
 const langs={fr:'fr-FR',en:'en-GB',es:'es-ES'};
 const skip=e=>e?.closest?.('script,style,noscript,pre,code,textarea,[translate="no"]');
 function textNode(n){
  if(skip(n.parentElement))return;
  const current=n.nodeValue||'';
  const last=textLast.get(n);
  if(!textOrigin.has(n) || (last!==undefined && last!==current))textOrigin.set(n,current);
  const original=textOrigin.get(n)||'';
  const k=normalize(original);
  const translated=lang==='fr'?k:(translations[lang]?.[k]||k);
  const left=(original.match(/^\s*/)||[''])[0],right=(original.match(/\s*$/)||[''])[0];
  const next=k?left+translated+right:original;
  textLast.set(n,next);
  if(current!==next)n.nodeValue=next;
 }
 function attrNode(el){
  if(skip(el))return;
  const attrs=['alt','aria-label','title','placeholder'];
  if(el.tagName==='META' && (el.name==='description'||['og:title','og:description'].includes(el.getAttribute('property'))))attrs.push('content');
  for(const name of attrs) {
   if(!el.hasAttribute(name))continue;
   let orig=attributeOrigin.get(el),prev=attributeLast.get(el);
   if(!orig){orig={};attributeOrigin.set(el,orig)}
   if(!prev){prev={};attributeLast.set(el,prev)}
   const current=el.getAttribute(name)||'';
   if(orig[name]===undefined || (prev[name]!==undefined && prev[name]!==current))orig[name]=current;
   const value=lang==='fr'?orig[name]:(translations[lang]?.[normalize(orig[name])]||orig[name]);
   prev[name]=value;
   if(current!==value)el.setAttribute(name,value);
  }
 }
 function apply(){
  document.documentElement.lang=lang;
  const root=document.documentElement;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode()))textNode(node);
  for(const element of root.querySelectorAll('*'))attrNode(element);
  for(const sel of document.querySelectorAll('#safely-language-select'))sel.value=lang;
  for(const label of document.querySelectorAll('.safely-language label'))if(label.textContent!==languageLabel[lang])label.textContent=languageLabel[lang];
  for(const control of document.querySelectorAll('#safely-language-select'))control.setAttribute('aria-label',languageAria[lang]);
  const og=document.querySelector('meta[property="og:locale"]');if(og&&og.content!==langs[lang].replace('-','_'))og.content=langs[lang].replace('-','_');
  const isLegal=/\/(mentions-legales|cgv|cgv-parents|conditions-utilisation|confidentialite|cookies|accessibilite)\.html$/.test(location.pathname);
  let notice=document.querySelector('#safely-legal-language-notice');
  if(isLegal && lang!=='fr') {
    if(!notice){notice=document.createElement('p');notice.id='safely-legal-language-notice';notice.style.cssText='margin:26px auto;padding:15px 19px;max-width:900px;border-left:3px solid #a86e56;background:#fff7ef;color:#50372c;line-height:1.6;font:14px system-ui';(document.querySelector('main')||document.body).prepend(notice)}
    const noticeText=lang==='es'?'Esta traducción se ofrece a título informativo. En caso de discrepancia, prevalece la versión francesa, sin perjuicio de las leyes aplicables.':'This translation is provided for convenience. If versions differ, the French version prevails, subject to applicable law.';if(notice.textContent!==noticeText)notice.textContent=noticeText;
  } else if(notice)notice.remove();
 }
 function queue(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;apply()})}
 async function load(){
  if(loaded)return;
  const response=await fetch('/assets/i18n-dictionary.json',{cache:'force-cache'});
  if(!response.ok)throw new Error('Translations unavailable');
  translations=await response.json();
  loaded=true;
 }
 async function setLanguage(v,push=true){
  if(!supported.includes(v))return;
  lang=v;
  try{localStorage.setItem('safely.site.lang',v)}catch{}
  if(push){
   const url=new URL(location.href);
   if(v==='fr')url.searchParams.delete('lang');else url.searchParams.set('lang',v);
   history.replaceState(null,'',url.pathname+url.search+url.hash);
  }
  if(v!=='fr'&&!loaded){try{await load()}catch(err){console.warn('Safely translations unavailable',err);return}}
  apply();
 }
 if(selector)selector.addEventListener('change',e=>setLanguage(e.target.value));
 const observer=new MutationObserver(records=>{
  if(!records.some(x=>x.type==='childList'||x.type==='characterData'||x.type==='attributes'))return;
  queue();
 });
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','aria-label','title','placeholder','content']});
 setLanguage(lang,false);
})();
