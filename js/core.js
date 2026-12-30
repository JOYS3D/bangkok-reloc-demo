/* Bangkok Reloc demo · shared helpers. Classic scripts, no dependency, no network. */
var KEY='bkkreloc-demo-2';
function freshState(){return {lang:'en',night:false,role:'gg',files:null,homes:null,biz:null,events:null,log:[],mine:null,answers:null,net:{},ai:null,q:null,day:new Date().toDateString()};}
var S=freshState();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function load(){try{var x=JSON.parse(localStorage.getItem(KEY));if(x&&x.files){if(x.day===new Date().toDateString())S=Object.assign(freshState(),x);else{S.lang=x.lang;S.night=x.night;}}}catch(e){}}
/* bilingual text: t(['English','Français']) */
function t(x){if(x==null)return '';if(Array.isArray(x))return S.lang==='fr'?x[1]:x[0];return String(x);}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function T(x){return esc(t(x));}
function $(q,r){return (r||document).querySelector(q);}
function $$(q,r){return Array.prototype.slice.call((r||document).querySelectorAll(q));}
var DAY=864e5;
function dayFrom(n){var d=new Date();d.setHours(9,0,0,0);return d.getTime()+n*DAY;}
function fdate(ms,long){return new Date(ms).toLocaleDateString(S.lang==='fr'?'fr-FR':'en-GB',long?{weekday:'long',day:'numeric',month:'long'}:{day:'numeric',month:'short'});}
function daysTo(ms){var a=new Date();a.setHours(0,0,0,0);var b=new Date(ms);b.setHours(0,0,0,0);return Math.round((b-a)/DAY);}
function rel(ms){var d=daysTo(ms);if(d===0)return t(['today','aujourd’hui']);if(d===1)return t(['tomorrow','demain']);if(d===-1)return t(['yesterday','hier']);return d>0?t(['in '+d+' days','dans '+d+' jours']):t([(-d)+' days ago','il y a '+(-d)+' jours']);}
var ICON={
home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',files:'M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5',shop:'M4 9l1-5h14l1 5M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-6h4v6',
cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',net:'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 20a7 7 0 0 1 14 0M19 9a2 2 0 1 0 0-4M22 16a4 4 0 0 0-3-3.6',spark:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',deal:'M3 12l5-5 4 3 4-3 5 5-6 6-3-2-3 2z',
grid:'M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z',arrow:'M5 12h14M13 6l6 6-6 6',back:'M19 12H5M11 6l-6 6 6 6',check:'M5 13l4 4L19 7',close:'M6 6l12 12M18 6L6 18',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',moon:'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z',
doc:'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7',log:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',play:'M7 5l12 7-12 7z',pause:'M7 5h3v14H7zM14 5h3v14h-3z',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5z',chat:'M4 5h16v11H9l-5 4z',menu:'M4 7h16M4 12h16M4 17h16',out:'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',copy:'M8 8h12v12H8zM16 8V4H4v12h4'};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';}
var PIN='<svg class="pin" viewBox="0 0 48 58" aria-hidden="true"><path class="p1" d="M24 0C10.700 0 0 10.500 0 23.500 0 40 24 58 24 58s24-18 24-34.500C48 10.500 37.300 0 24 0z"/><path class="p2" d="M24 8l2 6 3 4h3l3 5-1.500 1.500 2.500 4.500h-3v7h-6v-5a3 3 0 0 0-6 0v5h-6v-7h-3l2.500-4.500L13 23l3-5h3l3-4z"/></svg>';
function logo(){return '<a class="logo" href="#/" aria-label="Bangkok Reloc">'+PIN+'<span>Bangkok<b>Reloc</b></span></a>';}
function langBtn(){return '<button class="lang" data-a="lang" aria-label="'+t(['Passer en français','Switch to English'])+'">'+(S.lang==='fr'?'EN':'FR')+'</button>';}
function toast(x){var e=$('#toast');e.textContent=t(x);e.className='on';clearTimeout(toast.k);toast.k=setTimeout(function(){e.className='';},3600);}
function log(who,txt,file){S.log.unshift({at:Date.now(),who:who,txt:txt,file:file||null});S.log=S.log.slice(0,40);}
function go(h){if(location.hash===h)render();else location.hash=h;}
var ACT={}; /* click actions, registered by each file */
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var f=ACT[b.getAttribute('data-a')];if(f){if(b.tagName==='A')e.preventDefault();f(b.getAttribute('data-v'),b,e);}});
ACT.lang=function(){S.lang=S.lang==='fr'?'en':'fr';save();render(true);};
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
