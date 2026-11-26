(()=>{
 const opens=Date.parse('2026-11-28T11:15:00+01:00');
 const preview=location.protocol==='file:';let offset=0,verified=preview,opened=false;
 const by=id=>document.getElementById(id); const root=document.documentElement;
 function open(){if(opened)return;opened=true;root.classList.remove('launch-locked');by('launch-teaser').hidden=true;clearInterval(timer);window.dispatchEvent(new Event('mob-launch'));}
 function render(){if(opened)return;const remaining=Math.max(0,opens-(Date.now()+offset));const s=Math.ceil(remaining/1000);for(const [id,n] of [['days',Math.floor(s/86400)],['hours',Math.floor(s/3600)%24],['minutes',Math.floor(s/60)%60],['seconds',s%60]])by('launch-'+id).textContent=String(n).padStart(2,'0');if(remaining===0&&verified)open();}
 async function sync(){if(preview||opened)return;try{const r=await fetch('/api/state?launch=1',{cache:'no-store'});if(!r.ok)throw Error();const d=await r.json();if(!Number.isFinite(d.now))throw Error();offset=d.now-Date.now();verified=true;render();}catch{by('launch-status').textContent='Verbindung wird geprüft …';}}
 const timer=setInterval(()=>{render();if(!opened&&!preview&&(!verified||Date.now()+offset>=opens))sync()},1000);
 if(preview){by('launch-preview').hidden=false;by('launch-preview').onclick=open;}render();sync();document.addEventListener('visibilitychange',()=>{if(!document.hidden){render();sync()}});
})();