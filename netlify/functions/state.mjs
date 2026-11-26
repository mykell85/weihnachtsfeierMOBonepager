import {getStore} from '@netlify/blobs';
import {timingSafeEqual} from 'node:crypto';
import {initial,apply} from '../../public/game.js';
const reply=(status,data)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const authorized=pin=>{const secret=process.env.ORGANIZER_PIN;if(!secret||typeof pin!=='string')return false;const a=Buffer.from(pin),b=Buffer.from(secret);return a.length===b.length&&timingSafeEqual(a,b)};
export default async request=>{
 try{
 const store=getStore({name:'mob-weihnachtswelt-v1',consistency:'strong'});
 const entry=await store.getWithMetadata('round',{type:'json'});const state=entry?.data||initial();
 if(request.method==='GET')return reply(200,{state});
 if(request.method!=='POST')return reply(405,{error:'Methode nicht erlaubt.'});
 const a=await request.json();if(a.type==='verify')return authorized(a.pin)?reply(200,{ok:true,state}):reply(403,{error:process.env.ORGANIZER_PIN?'Falscher Organisator-Code.':'ORGANIZER_PIN fehlt in Netlify.'});
 if(a.revision!==state.revision)return reply(409,{error:'Jemand war schneller. Der Stand wurde aktualisiert – bitte erneut tippen.',state});
 let next;try{next=apply(state,a,authorized(a.pin))}catch(e){return reply(400,{error:e.message,state})}
 const result=await store.setJSON('round',next,entry?{onlyIfMatch:entry.etag}:{onlyIfNew:true});
 if(!result.modified)return reply(409,{error:'Gleichzeitige Änderung. Bitte erneut versuchen.'});
 return reply(200,{state:next});
 }catch(e){console.error(e);return reply(503,{error:'Der gemeinsame Spielstand ist gerade nicht erreichbar. Bitte erneut versuchen.'})}
};
