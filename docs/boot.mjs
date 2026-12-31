const RELEASE="1.31.1-8d7811be-84c9-4e3c-9761-6bc15cb2a2ab";
const status=document.querySelector('#status');
const base=new URL('./',import.meta.url);
try{
 if(!('serviceWorker' in navigator))throw Error('This pilot needs a browser with service workers over HTTPS or localhost.');
 const workerURL=new URL('./worker.mjs?release='+encodeURIComponent(RELEASE),base).href;
 await navigator.serviceWorker.register(workerURL,{type:'module',scope:base.href,updateViaCache:'none'});
 await navigator.serviceWorker.ready;
 if(navigator.serviceWorker.controller?.scriptURL!==workerURL)await new Promise((resolve,reject)=>{
  const check=()=>{if(navigator.serviceWorker.controller?.scriptURL===workerURL){clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange',check);resolve();}};
  const timer=setTimeout(()=>{navigator.serviceWorker.removeEventListener('controllerchange',check);reject(Error('The new game loader could not activate. Reload the pilot.'));},20000);
  navigator.serviceWorker.addEventListener('controllerchange',check);check();
 });
 // Open the existing game UI at the top level, preserving its viewport,
 // language selector, localized legal links and fullscreen/input behavior.
 location.replace(new URL('game/'+RELEASE+'/'+(/\/2p(?:\/|\/index\.html)?$/.test(location.pathname)?'2p':'index.html')+location.search+location.hash,base).href);
}catch(error){status.textContent=error.message;}
