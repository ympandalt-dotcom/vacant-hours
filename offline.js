// ---------- Playing with no internet (website only; see sw.js) ----------
if(RB_WEB&&'serviceWorker' in navigator){
 const el=document.getElementById('off-ok'),say=t=>{el.textContent=t};
 if(!navigator.serviceWorker.controller)say('Saving the game for offline play\u2026');
 navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{say('Saved: works with no internet');navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})})
  .catch(()=>say(navigator.onLine?'Could not save for offline play':''));
}
