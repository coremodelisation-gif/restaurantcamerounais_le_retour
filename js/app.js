/* Installation sur téléphone (Android) et ordinateur. Demande une adresse en https. */
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
{let ev;const b=document.querySelectorAll('.inst');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.forEach(x=>x.hidden=false)});
b.forEach(x=>x.onclick=async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;b.forEach(y=>y.hidden=true)});
addEventListener('appinstalled',()=>b.forEach(x=>x.hidden=true))}
