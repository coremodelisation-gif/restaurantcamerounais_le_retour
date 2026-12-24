/* ===== AVIS CLIENTS =====
   Ajoutez ici les vrais avis reçus (SMS, e-mail, livre d'or), avec l'accord de leur auteur.
   Les étoiles, la moyenne et les cartes apparaissent alors toutes seules sur l'accueil et la page Avis.
   Modèle : {nom:'Prénom N.', note:5, plat:'Ndolé', date:'2027-01-15', texte:'...'}, */
const AVIS=[
];
{
const q=(s,r=document)=>r.querySelector(s),E=n=>`<span class="ets" role="img" aria-label="${n} sur 5">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" class="${i<=Math.round(n)?'p':''}"><path d="M12 2l3 6.6 7 .8-5.200 4.900 1.400 7L12 17.800 5.800 21.300l1.400-7L2 9.400l7-.8z"/></svg>`).join('')}</span>`;
const t=s=>{const d=document.createElement('i');d.textContent=s??'';return d.innerHTML};
const carte=a=>`<article class="av">${E(a.note)}<p>${t(a.texte)}</p><footer><b>${t(a.nom)}</b><span>${t(a.plat)}${a.date?', '+new Date(a.date).toLocaleDateString('fr-FR',{month:'long',year:'numeric'}):''}</span></footer></article>`;
document.querySelectorAll('[data-avis]').forEach(z=>{const n=+z.dataset.avis||AVIS.length;if(!AVIS.length)return;
 const m=AVIS.reduce((s,a)=>s+a.note,0)/AVIS.length;
 z.innerHTML=`<div class="moy"><strong>${m.toFixed(1).replace('.',',')}</strong>${E(m)}<span>${AVIS.length} avis</span></div><div class="g3">${[...AVIS].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,n).map(carte).join('')}</div>`});
const f=q('#af');
if(f){f.onsubmit=e=>{e.preventDefault();const v=n=>f.elements[n].value.trim(),note=v('note'),er=q('.er',f),o=q('.ok',f);o.hidden=true;er.textContent=!note?'Choisissez une note.':!v('nom')?'Indiquez votre prénom.':v('texte').length<10?'Écrivez au moins une phrase.':'';if(er.textContent)return;
 const m=`Bonjour, voici mon avis :\n${note}/5${v('plat')?', '+v('plat'):''}\n${v('texte')}\n${v('nom')}\n${f.elements.accord.checked?"J'accepte qu'il soit publié sur votre site.":'Merci de ne pas le publier.'}`,u=encodeURIComponent;
 o.hidden=false;o.innerHTML=`<strong>Votre avis est prêt. Il reste à l'envoyer :</strong><pre></pre><div class="acts"><a class="bt d" href="sms:+33641022814?&body=${u(m)}">Par SMS</a><a class="bt w" href="mailto:audril-@hotmail.fr?subject=${u('Mon avis')}&body=${u(m)}">Par e-mail</a></div>`;q('pre',o).textContent=m};
 const n=new URLSearchParams(location.search).get('note');if(/^[1-5]$/.test(n))f.elements.note.value=n}
}
