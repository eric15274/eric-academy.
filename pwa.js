'use strict';
let deferredPrompt=null;
const installButton=document.getElementById('install');
if('serviceWorker' in navigator && (location.protocol==='https:' || location.hostname==='localhost')){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();deferredPrompt=event;
  if(installButton)installButton.classList.remove('hidden');
});
if(installButton)installButton.addEventListener('click',async()=>{
  if(!deferredPrompt){alert('Ouvre le menu de Chrome puis choisis Installer l’application ou Ajouter à l’écran d’accueil.');return;}
  deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installButton.classList.add('hidden');
});
window.addEventListener('appinstalled',()=>installButton?.classList.add('hidden'));
