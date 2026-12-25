{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* --- Carte : modifiez ici les plats et les prix --- */
const SIG=[
['ndole','Ndolé','Le vrai goût du','Littoral',"Le plat du Littoral","Feuilles de ndolé mijotées à la pâte d'arachide, bœuf fondant et crevettes, servies avec des plantains mûrs frits.",15],
['pouletdg','Poulet DG','Le grand','Jour de fête',"Le plat des grandes occasions","Poulet doré, plantains mûrs, carottes, haricots verts et poivrons, sautés ensemble dans une sauce tomate relevée.",17],
['poisson','Poisson braisé','Au charbon, le','Au charbon',"La braise des bords du Wouri","Poisson entier mariné aux épices et grillé, citron, piment et accompagnement au choix.",18],
['eru','Eru','Venu du Sud-Ouest, l\'','Sud-Ouest',"Avec son water-fufu","Feuilles d'okok finement coupées, épinards, huile de palme, bœuf et crevettes, servies avec water-fufu ou garri.",15],
['mbongo','Mbongo tchobi','Tout noir, le','Pays bassa',"La sauce noire des Bassa","Viande ou poisson mijoté dans une sauce sombre aux épices grillées, avec plantains.",16],
['soya','Soya','La brochette','Grand Nord',"Le bœuf grillé du Nord","Brochettes de bœuf roulées dans l'arachide et les épices, oignon rouge et piment.",12],
['achu','Taro sauce jaune','Au creux du','Hauts plateaux',"Le plat des hauts plateaux de l'Ouest","Taro pilé, creusé au centre pour accueillir la sauce jaune à l'huile de palme et ses viandes.",16],
['beignets','Beignets haricots','Comme au quartier,','De la rue',"Le petit-déjeuner camerounais","Beignets soufflés tout chauds et haricots rouges mijotés, l'accord que tout le pays connaît.",8],
['koki','Koki','Dans sa feuille, le','Le Mungo',"Le gâteau de fête du Mungo","Haricots cornille moulus et montés à l'huile de palme rouge, cuits à la vapeur dans la feuille de bananier, avec des plantains mûrs.",12],
['gombo','Sauce gombo','Longue en bouche, la','Partout',"La sauce qui file","Gombo, tomate et piment mijotés avec bœuf et poisson fumé, à attraper avec le couscous de maïs.",14],
['braise','Poulet braisé','Sur la braise, le','Au charbon',"Le poulet des soirs d'été","Demi-poulet mariné, saisi sur la braise jusqu'à ce que la peau croustille, servi avec sa sauce.",15],
['safou','Safou et manioc','En saison, le','Du Sud',"La prune que l'on mange salée","Des safous braisés, violets dehors et verts dedans, à manger chauds avec du manioc fondant.",8]];
/* Pages des plats : photo -> page */
const PAGES={"ndole": "plat-ndole.html", "pouletdg": "plat-pouletdg.html", "poisson": "plat-poisson.html", "eru": "plat-eru.html", "mbongo": "plat-mbongo.html", "soya": "plat-soya.html", "achu": "plat-achu.html", "beignets": "plat-beignets.html", "koki": "plat-koki.html", "gombo": "plat-gombo.html", "braise": "plat-braise.html", "kondre": "plat-kondre.html", "nkui": "plat-nkui.html", "okok": "plat-okok.html", "corn": "plat-corn.html", "pistache": "plat-pistache.html", "khati": "plat-khati.html", "mafe": "plat-mafe.html", "pepper": "plat-pepper.html", "plantain": "plat-plantain.html", "batons": "plat-batons.html", "safou": "plat-safou.html", "folere": "boissons.html", "bissap": "boissons.html"};
/* Vignettes de la carte : nom du plat -> photo */
const VIG={'Beignets haricots':'beignets','Accras de morue':'accras','Ndolé':'ndole','Eru':'eru','Mbongo tchobi':'mbongo','Taro sauce jaune':'achu','Sauce gombo':'gombo','Koki':'koki','Riz sauté camerounais':'riz','Poulet DG':'pouletdg','Poisson braisé':'poisson','Poulet braisé':'braise','Soya':'soya','Plantains mûrs frits':'plantain','Piment maison':'piment','Salade de fruits':'fruits','Beignets sucrés':'beig2','Jus de bissap':'bissap','Foléré menthe':'folere','Jus de gingembre':'gingembre','Jus d\'ananas':'ananas','« 33 » Export':'export','Mützig':'mutzig','Thé ou café':'cafe','Top Orange':'toporange','Top Grenadine':'topgrenadine','Top Ananas':'topananas','Top Pamplemousse':'toppamplemousse','Djino Cocktail':'djino','Okok':'okok','Kondrè':'kondre','Njama-njama et khati khati':'khati','Corn tchap':'corn','Mets de pistache':'pistache','Safou et manioc':'safou','Nkui':'nkui','Sauce arachide':'mafe','Pepper soup':'pepper','Salade d\'avocat':'avocat','Miondo':'batons','Bobolo':'batons'};
const MENU=[
['Pour commencer','beignets',[['Beignets haricots','Beignets soufflés à la levure et haricots rouges mijotés à la tomate',8],['Accras de morue','Morue dessalée, herbes fraîches et piment doux, frits à la minute',7],['Pastels au poisson','Petits chaussons frits farcis au poisson, sauce tomate pimentée',7],['Salade d\'avocat','Avocat mûr, tomate, oignon rouge et citron vert',7],['Safou et manioc','Prunes braisées, chair salée et fondante, manioc vapeur, en saison',8],['Pepper soup','Bouillon clair et très épicé, au poisson ou au bœuf',9]]],
['Sauces et mijotés','ndole',[['Ndolé','Feuilles de ndolé, pâte d\'arachide, bœuf et crevettes, plantains frits',15],['Eru','Feuilles d\'okok finement coupées, épinards, huile de palme, water-fufu',15],['Mbongo tchobi','Viande ou poisson, sauce noire aux épices grillées',16],['Taro sauce jaune','Taro pilé, sauce jaune, viandes',16],['Sauce arachide','Bœuf mijoté dans une sauce onctueuse à l\'arachide, riz blanc',13],['Sauce gombo','Bœuf et poisson fumé, couscous de maïs',14],['Koki','Gâteau de haricots à l\'huile de palme, plantain vapeur',12],['Okok','Feuilles d\'okok, arachide et jus de noix de palme, manioc',14],['Kondrè','Plantains verts et chèvre mijotés aux épices de l\'Ouest',17],['Njama-njama et khati khati','Poulet grillé, légumes verts, fufu de maïs',16],['Corn tchap','Maïs et haricots à l\'huile de palme, avocat',12],['Mets de pistache','Graines de courge cuites en feuille de bananier',14],['Nkui','Sauce filante des hautes terres, couscous de maïs',15],['Riz sauté camerounais','Légumes, bœuf et crevettes',13]]],
['Braisés et grillades','soya',[['Poulet DG','Plantains, légumes, sauce tomate relevée',17],['Poisson braisé','Poisson entier, citron, accompagnement au choix',18],['Poulet braisé','Demi-poulet mariné, peau croustillante, frites de plantain',15],['Soya','Cinq brochettes de bœuf, épices et arachide',12],['Porc braisé','Morceaux grillés au charbon, oignon cru et piment',14]]],
['Accompagnements','plantain',[['Plantains mûrs frits','Dorés dehors, fondants dedans',4],['Miondo','Fins bâtonnets de manioc fermenté, cuits en feuille',4],['Bobolo','Le grand frère du miondo, plus ferme',4],['Water-fufu','Manioc fermenté, souple et légèrement acidulé',4],['Couscous de maïs','Boule de farine de maïs, à manger à la main',4],['Riz blanc','Nature, pour les sauces',3],['Piment maison','Vert ou rouge',1]]],
['Desserts','fruits',[['Salade de fruits','Mangue, ananas, papaye',6],['Beignets sucrés','Servis chauds',5],['Banane flambée au rhum','Banane mûre, sucre roux, rhum',7]]],
['Jus et sodas','folere',[['Jus de bissap','Fleurs d\'hibiscus, 33 cl',4],['Foléré menthe','Hibiscus du nord et menthe fraîche, 33 cl',4],['Jus de gingembre','Pressé, relevé, 33 cl',4],['Jus d\'ananas','33 cl',4],['Top Orange','Soda à l\'orange, Boissons du Cameroun',3.5],['Top Grenadine','Soda à la grenadine, Boissons du Cameroun',3.5],['Top Ananas','Soda à l\'ananas, Boissons du Cameroun',3.5],['Top Pamplemousse','Soda au pamplemousse, Boissons du Cameroun',3.5],['Djino Cocktail','Cocktail de fruits, Boissons du Cameroun',3.5],['Eau minérale','50 cl',2.5],['Thé ou café','Chaud, à toute heure',2.5]]],
['Bières','biere',[['« 33 » Export','Blonde de type lager',6],['Castel Beer','Blonde de type lager',6],['Mützig','Blonde de type lager',6],['Beaufort','Blonde de type lager',6],['Isenbeck','Blonde de type lager',6]]]];
const PR={};MENU.forEach(g=>g[2].forEach(i=>PR[i[0]]=i[2]));SIG.forEach(s=>PR[s[1]]=s[6]);
const eur=n=>n.toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0})+' €';
const ID=Object.keys(PR);
if($('#tr'))$('#tr').innerHTML=SIG.map((s,i)=>`<li class="${i>2?'or':''}"><div class="cd"><h3><span class="sc">${s[3]}</span>${s[1]}</h3><p>${s[5]}</p><a class="hi" href="${PAGES[s[0]]}">Histoire et recette</a><button class="bt" type="button" data-add="${ID.indexOf(s[1])}" aria-label="Commander : ${s[1]}">Commander</button></div><a class="ph" href="${PAGES[s[0]]}" aria-label="${s[1]} : ingrédients, recette et histoire"><span class="pl">${assiette(s[0],'',292)}</span></a><div class="pr"><small>Prix</small>${eur(s[6])}</div></li>`).join('');
if($('#menu')){
const G=MENU.map((g,k)=>`<section class="gp" data-k="${k}"><h3>${g[0]}</h3><div class="pl">${assiette(g[1],'',100)}</div>${g[2].map(i=>`<div class="it"><div class="${VIG[i[0]]?'vg':''}">${VIG[i[0]]?(PAGES[VIG[i[0]]]?`<a class="pl" href="${PAGES[VIG[i[0]]]}" aria-label="${i[0]} : histoire et recette">${assiette(VIG[i[0]],'',62)}</a>`:`<span class="pl">${assiette(VIG[i[0]],'',62)}</span>`):''}<div><b>${PAGES[VIG[i[0]]]?`<a href="${PAGES[VIG[i[0]]]}">${i[0]}</a>`:i[0]}</b>${i[1]?`<p>${i[1]}</p>`:''}</div></div><strong>${eur(i[2])}</strong><button class="add" type="button" data-add="${ID.indexOf(i[0])}" aria-label="Ajouter ${i[0]}">+</button></div>`).join('')}</section>`);$('#menu').innerHTML=`<div>${G.slice(0,3).join('')}</div><div>${G.slice(3).join('')}</div>`;
$('.tabs').innerHTML=['Tout',...MENU.map(g=>g[0])].map((t,i)=>`<button type="button" aria-pressed="${!i}" data-t="${i-1}">${t}</button>`).join('');
$('.tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x==b));const t=+b.dataset.t;$$('.gp').forEach(g=>g.hidden=t>=0&&+g.dataset.k!=t);$('#menu').className=t<0?'':'one'};
}

/* --- Plat en vedette --- */
const hero=$('.hero');let cur=0,busy;
const show=i=>{if(i==cur||busy)return;busy=1;hero.classList.remove('go');void hero.offsetWidth;hero.classList.add('out');const s=SIG[i],im=new Image;im.src=photo(s[0],$('#hd').clientWidth*.88*1.02/PHOTOS[s[0]].d);
const put=()=>{cur=i;$('#hd').innerHTML=assiette(s[0],s[1],$('#hd').clientWidth);$('#hs').textContent=s[2];$('#ht').textContent=s[1];$('#hb').textContent=s[4];$('#hx').textContent=s[5];$('#hp').textContent=eur(s[6]);if($('#hl'))$('#hl').href=PAGES[s[0]];hero.classList.remove('out');void hero.offsetWidth;hero.classList.add('go');busy=0};
setTimeout(()=>{im.decode().then(put,put)},calm?0:320)};
if($('#tr')){
$('#ha').onclick=()=>add(SIG[cur][1]);
const lien=()=>{const a=$('#hl');if(a)a.href=PAGES[SIG[cur][0]]};lien();
/* Le plat en vedette change tout seul, sauf si le visiteur a mis en pause */
$('#hv').onclick=()=>show((cur+1)%SIG.length);
setInterval(()=>{if(play&&!document.hidden&&!hero.matches(':hover')&&!hero.contains(document.activeElement)&&scrollY<innerHeight*.6&&!$('#dlg').open)show((cur+1)%SIG.length)},9000);

/* --- Carrousel --- */
const tr=$('#tr');let play=!calm,hold=0,seen=1;
const step=d=>{const w=tr.children[1].offsetLeft-tr.children[0].offsetLeft,max=tr.scrollWidth-tr.clientWidth;let x=(Math.round(tr.scrollLeft/w)+d)*w;if(d>0&&tr.scrollLeft>max-8)x=0;if(d<0&&tr.scrollLeft<8)x=max;tr.scrollTo({left:x,behavior:calm?'auto':'smooth'})};
const ico=()=>{$('#pa').setAttribute('aria-label',play?'Mettre le défilement en pause':'Relancer le défilement');$('#pa path').setAttribute('d',play?'M8 5v14M16 5v14':'M8 5l11 7-11 7Z')};ico();
$('#nx').onclick=()=>step(1);$('#pv').onclick=()=>step(-1);$('#pa').onclick=()=>{play=!play;ico()};
tr.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();step(e.key=='ArrowRight'?1:-1)}});
const car=$('.car');car.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')hold=1});car.addEventListener('pointerleave',()=>hold=0);tr.addEventListener('touchstart',()=>{play=false;ico()},{passive:true});
const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(tr);
setInterval(()=>{if(play&&!hold&&seen&&!document.hidden&&!$('#dlg').open&&!(car.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')))step(1)},2800);
}

/* --- Commande --- */
let cart={},tm;
const say=t=>{const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>o.classList.remove('on'),2200)};
const total=()=>Object.entries(cart).reduce((a,[k,q])=>a+PR[k]*q,0);
const draw=()=>{const E=Object.entries(cart),c=E.reduce((a,e)=>a+e[1],0),n=$('#n');n.textContent=c;$$('.nb').forEach(x=>{x.textContent=c;x.hidden=!c});n.classList.remove('p');void n.offsetWidth;n.classList.add('p');$('#cf').hidden=!c;$('#cf').style.display=c?'':'none';$('#cf .ok').hidden=true;
$('#ls').innerHTML=c?E.map(([k,q])=>`<div class="ln"><b>${k}</b><div class="q"><button type="button" data-q="-1" data-k="${ID.indexOf(k)}" aria-label="Retirer un ${k}">−</button><span>${q}</span><button type="button" data-q="1" data-k="${ID.indexOf(k)}" aria-label="Ajouter un ${k}">+</button></div><strong>${eur(PR[k]*q)}</strong></div>`).join('')+`<div class="tt"><span>Total estimé</span><span>${eur(total())}</span></div>`:`<div class="em"><div class="pl">${assiette('ndole')}</div><p>Votre commande est vide pour l'instant.</p><button class="bt" type="button" data-go>Parcourir la carte</button></div>`;
try{localStorage.setItem('retour-cart',JSON.stringify(cart))}catch{}};
const add=k=>{cart[k]=(cart[k]||0)+1;draw();say(k+' ajouté à votre commande')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add(ID[+b.dataset.add]);const c=e.target.closest('[data-nom]');if(c&&PR[c.dataset.nom])add(c.dataset.nom)});
$$('[data-panier]').forEach(b=>b.onclick=()=>$('#dlg').showModal());
$('#ls').onclick=e=>{if(e.target.closest('[data-go]')){$('#dlg').close();if($('#menu'))$('#menu').scrollIntoView();else location.href='carte.html';return}const b=e.target.closest('[data-q]');if(!b)return;const k=ID[+b.dataset.k],i=b.dataset.k,q=b.dataset.q;cart[k]+=+q;if(cart[k]<1)delete cart[k];draw();($(`[data-k="${i}"][data-q="${q}"]`,$('#ls'))||$('#x')).focus()};
$('#open-cart').onclick=()=>$('#dlg').showModal();$('#x').onclick=()=>$('#dlg').close();$('#dlg').onclick=e=>{if(e.target==$('#dlg'))$('#dlg').close()};
const mode=()=>$('#la').hidden=$('#c-mode').value!='Livraison à domicile';$('#c-mode').onchange=mode;$('#la').style.cssText='';

/* --- Formulaires : préparent un message à envoyer --- */
const TEL='+33641022814',MAIL='audril-@hotmail.fr',pad=n=>String(n).padStart(2,'0');
const D=new Date,today=`${D.getFullYear()}-${pad(D.getMonth()+1)}-${pad(D.getDate())}`;
$('#c-date').min=$('#c-date').value=today;if($('#b-date'))$('#b-date').min=$('#b-date').value=today;
const mins=t=>{const[a,b]=t.split(':');return a*60+ +b},opn=t=>{const m=mins(t);return m>=660||m<90};
const T0=new Date(D.getTime()+45*6e4),t0=`${pad(T0.getHours())}:${pad(Math.floor(T0.getMinutes()/15)*15)}`;$('#c-heure').value=opn(t0)?t0:'12:00';if($('#b-date')&&D.getHours()>=20)$('#b-date').value=(d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`)(new Date(D.getFullYear(),D.getMonth(),D.getDate()+1));
/* Heure : toutes les heures et toutes les minutes, en deux listes */
$$('input[type=time]').forEach(t=>{const L=t.closest('label'),g=document.createElement('div'),d=document.createElement('span'),[h,m]=(t.value||'20:00').split(':'),
o=(n,v,f)=>Array.from({length:n},(_,i)=>`<option value="${pad(i)}"${pad(i)==v?' selected':''}>${f(i)}</option>`).join('');
g.className='chp';d.id=t.id+'-l';d.textContent=L.textContent.trim();g.innerHTML=`<div class="hm"><select id="${t.id}-h" aria-label="Heure">${o(24,h,i=>i+' h')}</select><select id="${t.id}-m" aria-label="Minutes">${o(60,m,i=>pad(i))}</select></div><small></small>`;g.prepend(d);
t.type='hidden';t.value=h+':'+m;L.replaceWith(g);g.append(t);
const maj=()=>{t.value=$('#'+t.id+'-h').value+':'+$('#'+t.id+'-m').value;const libre=t.id=='b-heure'&&/Mariage|privé|traiteur/.test($('#b-type').value),k=opn(t.value);$('small',g).textContent=k?(t.value<'02:00'?'Dans la nuit, après minuit':''):libre?'':'Le restaurant est fermé à cette heure (ouvert de 11 h à 1 h 30).'};
g.addEventListener('change',maj);if(t.id=='b-heure')$('#b-type').addEventListener('change',maj);t.maj=maj;maj()});
const fr=d=>{const[y,m,j]=d.split('-');return new Date(y,m-1,j).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})};
const val=i=>$('#'+i).value.trim();
const check=(f,p,extra)=>{let m='',el;const bad=(i,t)=>{if(!m){m=t;el=$('#'+i)}};
if(!val(p+'-nom'))bad(p+'-nom','Indiquez votre nom.');if(val(p+'-tel').replace(/\D/g,'').length<9)bad(p+'-tel','Indiquez un numéro de téléphone complet.');if(!val(p+'-date')||val(p+'-date')<today)bad(p+'-date','Choisissez une date à venir.');if(!opn(val(p+'-heure'))&&!(p=='b'&&/Mariage|privé|traiteur/.test(val('b-type'))))bad(p+'-heure-h','Choisissez une heure entre 11 h et 1 h 30.');extra(bad);
$('.er',f).textContent=m;el?.focus();return !m};
const ready=(f,sub,txt)=>{const o=$('.ok',f);o.hidden=false;const u=encodeURIComponent;o.innerHTML=`<strong>Votre message est prêt. Il reste à l'envoyer :</strong><pre></pre><div class="acts"><a class="bt d" href="sms:${TEL}?&body=${u(txt)}">Par SMS</a><a class="bt w" href="mailto:${MAIL}?subject=${u(sub)}&body=${u(txt)}">Par e-mail</a><button class="bt w" type="button">Copier</button></div><span class="note">Au 06 41 02 28 14 ou à ${MAIL}</span>`;$('pre',o).textContent=txt;
$('button',o).onclick=async()=>{try{await navigator.clipboard.writeText(txt);say('Message copié')}catch{getSelection().selectAllChildren($('pre',o));say('Message sélectionné, copiez-le')}};o.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})};
if($('#bf'))$('#bf').onsubmit=e=>{e.preventDefault();const f=e.target;$('.ok',f).hidden=true;if(!check(f,'b',bad=>{if(!(val('b-pers')>=1))bad('b-pers','Indiquez le nombre de personnes.')}))return;
ready(f,val('b-type')+', '+val('b-nom'),`Bonjour,\nDemande : ${val('b-type')}\n${fr(val('b-date'))} à ${val('b-heure')}, ${val('b-pers')} personne${val('b-pers')>1?'s':''}\n${val('b-msg')?val('b-msg')+'\n':''}${val('b-nom')}, ${val('b-tel')}`)};
$('#cf').onsubmit=e=>{e.preventDefault();const f=e.target,liv=!$('#la').hidden;$('.ok',f).hidden=true;if(!check(f,'c',bad=>{if(liv&&!val('c-adr'))bad('c-adr',"Indiquez l'adresse de livraison.")}))return;
ready(f,'Commande, '+val('c-nom'),`Bonjour, je souhaite commander :\n${Object.entries(cart).map(([k,q])=>q+' × '+k).join('\n')}\nTotal estimé : ${eur(total())}\n${val('c-mode')}${liv?' : '+val('c-adr'):''}\n${fr(val('c-date'))} à ${val('c-heure')}, paiement : ${val('c-pay').toLowerCase()}\n${val('c-nom')}, ${val('c-tel')}`)};
$$('form').forEach(f=>f.addEventListener('input',()=>$('.ok',f).hidden=true));
/* reserver.html#mariage, #evenement, #traiteur, #table : type de demande choisi d'avance */
const TYPE={'#mariage':'Mariage','#evenement':'Événement privé','#traiteur':'Service traiteur','#table':'Table au restaurant'};
const choix=()=>{const v=TYPE[location.hash];if(v&&$('#b-type')){$('#b-type').value=v;$('#b-heure').maj();$('#reserver').scrollIntoView()}};
addEventListener('hashchange',choix);
document.addEventListener('click',e=>{const b=e.target.closest('[data-combo]');if(!b)return;b.dataset.combo.split('|').forEach(k=>cart[k]=(cart[k]||0)+1);draw();say('Repas ajouté à votre commande')});

/* --- Ouvert ou fermé, à l'heure de Paris --- */
const clock=()=>{if(!$('#st'))return;const[h,m]=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date).split(':'),t=h*60+ +m,o=t>=660||t<90;$('#st').textContent=o?"Ouvert en ce moment":"Fermé, on ouvre à 11 h";$('#st').className='st'+(o?' o':'');const b=$('#now');b.hidden=false;b.style.left=t/14.4+'%';$('span',b).textContent=`${+h} h ${m}`};clock();setInterval(clock,3e4);

document.querySelector(`.jr [data-j="${new Date().getDay()}"]`)?.classList.add('auj');
const start=d=>{let c=d?.cart;if(!c)try{c=JSON.parse(localStorage.getItem('retour-cart'))}catch{}cart={};for(const k in c||{})if(PR[k]&&c[k]>0)cart[k]=Math.floor(c[k]);for(const i in d?.f||{})if($('#'+i))$('#'+i).value=d.f[i];$$('input[id$=-heure]').forEach(t=>t.maj?.());mode();draw()};
start();choix();
}
