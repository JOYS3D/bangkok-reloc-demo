/* Router, and the presenter's menu */
function render(keep){
 var h=(location.hash||'#/').slice(2).split('/'),r=$('#root'),y=window.scrollY,v;
 document.documentElement.lang=S.lang;
 if(h[0]==='start'){if(!qopen(h))return;r.innerHTML=quizView();quizInit();if(!keep){var qh=$('.quiz2 h1');if(qh)qh.focus({preventScroll:true});}}
 else if(h[0]==='sent'){if(!S.mine||!file(S.mine))return go('#/start');r.innerHTML=sentView();}
 else if(h[0]==='space')r.innerHTML=spaceView();
 else if(h[0]==='desk'){deskQ='';r.innerHTML=deskView(h[1]||'overview',h[2]);deskInit();}
 else if(h[0]==='login')r.innerHTML=loginView();
 else if(h[0]==='team')r.innerHTML=teamView();
 else if(h[0]==='bangkok')r.innerHTML=bkkView();
 else if(h[0]==='services'){r.innerHTML=servView();}
 else if(h[0]==='how')r.innerHTML=howView();
 else {r.innerHTML=homeView();homeInit();}
 window.scrollTo(0,keep?y:0);
 if(h[0]==='team'&&h[1]&&!keep){var te=document.getElementById(h[1]);if(te)te.scrollIntoView();}
 document.body.classList.toggle('pub',['start','desk','login','space','sent'].indexOf(h[0])<0);onScroll();
 if(h[0]==='services'&&h[1]&&!keep){var se=document.getElementById('s-'+h[1]);if(se)se.scrollIntoView();}
}
function onScroll(){document.body.classList.toggle('down',window.scrollY>520);}
window.addEventListener('scroll',onScroll,{passive:true});
ACT.reset=function(){S=freshState();seed();save();Q=null;go('#/login');toast(['The demo is fresh again.','La démo repart de zéro.']);};
window.addEventListener('hashchange',function(){closeModal();render();});
load();if(!S.files){seed();save();}render();
