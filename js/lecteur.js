/* ===== LECTEUR DE MUSIQUE =====
   Extraits de 30 secondes fournis par l'API publique de Deezer.
   Pour changer la liste : [numéro du titre sur deezer.com, artiste, titre].
   AUTO = true : la musique démarre seule (au premier clic si le navigateur bloque le son). */
const AUTO=true, VOLUME=.45;
const TITRES=[[564564462, "Manu Dibango", "Soul Makossa"],
 [667859332, "Les Têtes Brulées", "Essinga"],
 [2437245, "Richard Bona", "Dina Lam"],
 [926353342, "Charlotte Dipanda", "Coucou"],
 [1870920007, "Stanley Enow", "Hein Père"],
 [582989472, "Bébé Manga", "Amio"],
 [97329272, "Petit Pays", "Muto"],
 [93634440, "Charlotte Dipanda", "Ndolo Bukatè"],
 [2992227511, "Daphné", "Calée"],
 [483550752, "Tenor", "Kaba Ngondo"],
 [740450502, "Sam Fan Thomas", "African Typic Collection"],
 [468694952, "Grace Decca", "Munyengue"],
 [10086945, "Longuè Longuè", "Je ne mourrai pas"],
 [534370612, "Locko", "Supporter"],
 [4167214542, "Aveiro Djess", "Rambo"],
 [99420644, "Moni Bilé", "Osi tapa lambo lam"],
 [133895740, "Lapiro de Mbanga", "Mimba Vi"],
 [3790399362, "Lady Ponce", "Ça la"],
 [2830967802, "Mr Leo", "Jamais Jamais"],
 [4278918062, "Ekambi Brillant", "Moussoloki"],
 [63629340, "Henri Dikongué", "C'est la vie"],
 [130631954, "X-Maleya", "Yélélé"],
 [4038299641, "Blanche Bailly", "Célibataire"],
 [69915062, "Anne-Marie Nzié", "Béza ba dzo"],
 [3896935381, "Sally Nyolo", "Tamtam"],
 [1025159272, "Coco Mbassi", "Iwiye"],
 [3260496701, "Salatiel", "Anita"],
 [694611152, "Toto Guillaume", "Françoise"],
 [3759234082, "K-Tino", "Égalité oblige"],
 [79146447, "Kareyce Fotso", "Ndolo comment ça va"],
 [1225419282, "Cysoul", "Mouto"],
 [640639892, "Marthe Zambo", "Malea ma muto"],
 [97806374, "Sergeo Polo", "Amour & folie"],
 [4294723152, "Krys M", "Ma Moitié"],
 [570947732, "Ben Decca", "Ebongwa loko"],
 [3702998172, "Mimie", "237 mood"],
 [106121381, "Tom Yom's", "Madoi"],
 [2211336607, "Coco Argentée", "Made in Cameroun"],
 [2056963067, "Libianca", "People"]];
{
const q=(s,r=document)=>r.querySelector(s),au=new Audio;au.preload='auto';au.volume=VOLUME;
const lire=()=>{try{return JSON.parse(localStorage.getItem('retour-musique'))||{}}catch{return{}}};
const garder=()=>{try{localStorage.setItem('retour-musique',JSON.stringify({i,t:au.currentTime||0,stop,d:Date.now()}))}catch{}};
const m=lire(),cache={};
let i=Number.isInteger(m.i)&&TITRES[m.i]?m.i:Math.floor(Math.random()*TITRES.length),stop=m.stop??!AUTO,rates=0,attend=false,tour=0;
/* Deezer répond en JSONP : une balise script par titre */
window.deezer=id=>cache[id]??=new Promise((ok,ko)=>{const f='dz'+id,s=document.createElement('script'),fin=()=>{delete window[f];s.remove();clearTimeout(h)};const h=setTimeout(()=>{window[f]=()=>{};delete cache[id];ko('délai')},9000);
 window[f]=r=>{fin();r&&r.preview?ok(r):(delete cache[id],ko('absent'))};s.onerror=()=>{fin();delete cache[id];ko('réseau')};s.src=`https://api.deezer.com/track/${id}?output=jsonp&callback=${f}`;document.head.append(s)});
const box=q('#lecteur'),dit=(a,b)=>{q('#l-t').textContent=a;q('#l-a').textContent=b};
const etat=()=>{const on=!au.paused&&!au.ended;box.classList.toggle('on',on);box.classList.toggle('attend',attend&&!on);if(on)dit(TITRES[i][2],TITRES[i][1]);q('#l-p').setAttribute('aria-label',on?'Arrêter la musique':'Lancer la musique');q('#l-p path').setAttribute('d',on?'M8 5v14M16 5v14':'M8 5l11 7-11 7Z');document.querySelectorAll('[data-piste]').forEach(b=>b.classList.toggle('joue',on&&+b.dataset.piste===TITRES[i][0]))};
async function jouer(depuis=0){const n=++tour,[id,a,t]=TITRES[i];dit(t,a);
 try{const r=await deezer(id);if(n!==tour)return;q('#l-c').src=r.album.cover_medium;q('#l-l').href=r.link;au.src=r.preview;if(depuis)au.addEventListener('loadedmetadata',()=>{if(depuis<au.duration-1)au.currentTime=depuis},{once:true});
  if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:t,artist:a,artwork:[{src:r.album.cover_medium}]});
  if(stop){etat();return}
  await au.play();rates=0;attend=false}
 catch(e){if(n!==tour)return;if(e?.name==='NotAllowedError'){attend=true;dit('Touchez pour lancer la musique',a+', '+t)}else if(e?.name!=='AbortError'){delete cache[id];if(++rates<4)return aller(1);dit('Musique indisponible','Vérifiez la connexion')}}
 etat()}
const aller=d=>{i=(i+d+TITRES.length)%TITRES.length;garder();return jouer()};
const demarrer=()=>{stop=false;attend=false;rates=0;garder();au.src&&!au.ended&&au.currentTime<au.duration?au.play().then(etat,()=>jouer()):jouer()};
const arreter=()=>{stop=true;attend=false;tour++;au.pause();garder();etat()};
q('#l-p').onclick=()=>au.paused?demarrer():arreter();
q('#l-n').onclick=()=>{stop=false;aller(1)};q('#l-r').onclick=()=>{stop=false;aller(-1)};
au.onended=()=>aller(1);au.onplay=au.onpause=etat;au.onerror=()=>{if(au.src&&!stop){delete cache[TITRES[i][0]];if(++rates<4)aller(1)}};
au.ontimeupdate=()=>{q('#l-b').style.width=au.duration?au.currentTime/au.duration*100+'%':0};
/* Les navigateurs interdisent le son avant un geste : on démarre au premier clic, sauf sur le lecteur */
const geste=e=>{if(attend&&!stop&&!e.target.closest?.('#lecteur')){attend=false;au.play().then(etat,()=>{attend=true;etat()})}};
for(const g of['pointerup','touchend','click','keydown'])addEventListener(g,geste,{passive:true});
addEventListener('pagehide',garder);
document.addEventListener('click',e=>{const b=e.target.closest('[data-piste]');if(!b)return;const n=TITRES.findIndex(t=>t[0]===+b.dataset.piste);if(n===i&&!au.paused)return arreter();i=n;stop=false;rates=0;garder();jouer()});
if('mediaSession'in navigator){const h=navigator.mediaSession;h.setActionHandler('play',demarrer);h.setActionHandler('pause',arreter);h.setActionHandler('nexttrack',()=>aller(1));h.setActionHandler('previoustrack',()=>aller(-1))}
jouer(m.d&&Date.now()-m.d<6e4?m.t:0);
/* Page Musique : pochettes chargées quand on les voit */
const io=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);deezer(+e.target.dataset.piste).then(r=>{const g=q('img',e.target);g.src=r.album.cover_medium;g.hidden=false},()=>{})}),{rootMargin:'150px'});
document.querySelectorAll('.mu [data-piste]').forEach(b=>io.observe(b));
}
