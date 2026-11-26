import {PEOPLE,MISSIONS,GROUP_POOL} from './pools.js';
export const TEAM_NAMES=['Rentiere','Glühwein','Lametta','Zimtsterne'];
export const initial=()=>({revision:0,people:PEOPLE.map(name=>({name,status:'present',team:null})),teams:[],used:[],groupUsed:[],group:null,history:[],count:3});
const fail=msg=>{throw Error(msg)};
const shuffled=(a,rng)=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const choose=(pool,used,blocked,rng)=>{let a=pool.filter(x=>!used.includes(x.id)&&!blocked.includes(x.id));if(!a.length){const last=used.at(-1);used.length=0;a=pool.filter(x=>!blocked.includes(x.id)&&x.id!==last);if(!a.length)a=pool.filter(x=>!blocked.includes(x.id))}if(!a.length)fail('Alle Aufgaben sind gerade in Bearbeitung.');const item=a[Math.floor(rng()*a.length)];used.push(item.id);return item};
const teamFor=(s,id)=>s.teams.find(t=>t.name===id)||fail('Team nicht gefunden.');
export function apply(old,a,admin=false,rng=Math.random){
 const s=structuredClone(old);const protectedActions=['configure','drawTeams','move','score','reset'];if(protectedActions.includes(a.type)&&!admin)fail('Organisator-Code erforderlich.');
 switch(a.type){
 case 'configure': {if(!Array.isArray(a.people)||a.people.length>40)fail('Ungültige Teilnehmerliste.');const names=new Set();s.people=a.people.map(p=>{const name=String(p.name||'').trim();if(!name||name.length>40||names.has(name.toLowerCase())||!['present','later','absent'].includes(p.status))fail('Bitte eindeutige Namen und gültigen Status wählen.');names.add(name.toLowerCase());const prev=s.people.find(x=>x.name===name);return {name,status:p.status,team:p.status==='present'?prev?.team||null:null}});if(!s.teams.length){if(![2,3,4].includes(Number(a.count)))fail('Bitte zwei bis vier Teams wählen.');s.count=Number(a.count)}for(const p of s.people.filter(x=>x.status==='present'&&!x.team)){if(s.teams.length)p.team=[...s.teams].sort((a,b)=>s.people.filter(x=>x.team===a.name).length-s.people.filter(x=>x.team===b.name).length)[0].name}break;}
 case 'drawTeams': {if(s.teams.length&&(s.history.some(x=>x.kind==='mission')||s.teams.some(t=>t.score||t.pending)))fail('Nach Spielbeginn bitte Mitglieder einzeln verschieben. Für eine neue Auslosung zuerst zurücksetzen.');const people=s.people.filter(p=>p.status==='present');if(people.length<s.count*2)fail('Mindestens zwei Personen je Team erforderlich.');s.people.forEach(p=>p.team=null);s.teams=shuffled(TEAM_NAMES.slice(0,s.count),rng).map(name=>({name,score:0,pending:null}));shuffled(people,rng).forEach((p,i)=>p.team=s.teams[i%s.count].name);s.teams.sort((a,b)=>TEAM_NAMES.indexOf(a.name)-TEAM_NAMES.indexOf(b.name));break;}
 case 'move': {const p=s.people.find(x=>x.name===a.name);if(!p||p.status!=='present')fail('Teilnehmer nicht anwesend.');p.team=teamFor(s,a.team).name;break;}
 case 'score': {const t=teamFor(s,a.team);if(!Number.isInteger(a.score)||a.score<0||a.score>9999)fail('Ungültige Punktzahl.');t.score=a.score;break;}
 case 'reset': {const fresh=initial();fresh.people=s.people.map(p=>({...p,team:null}));fresh.count=s.count;fresh.revision=s.revision+1;return fresh;}
 case 'mission': {const t=teamFor(s,a.team);if(!s.people.some(p=>p.team===t.name&&p.status==='present'))fail('Das Team hat keine anwesenden Mitglieder.');if(t.pending)fail('Dieses Team hat bereits eine offene Mission.');const task=choose(MISSIONS,s.used,s.teams.map(t=>t.pending?.id).filter(Boolean),rng);t.pending={...task,drawId:'m-'+(s.revision+1)};break;}
 case 'resolve': {const t=teamFor(s,a.team);if(!t.pending||t.pending.drawId!==a.drawId)fail('Diese Mission ist nicht mehr offen.');if(typeof a.success!=='boolean')fail('Bitte Ergebnis auswählen.');const points=a.success?t.pending.points:0;t.score+=points;s.history.unshift({kind:'mission',team:t.name,title:t.pending.title,points,success:a.success});t.pending=null;break;}
 case 'group': {if(s.group)fail('Bitte die aktuelle Gruppenaktion erst abschließen.');s.group={...choose(GROUP_POOL,s.groupUsed,[],rng),drawId:'g-'+(s.revision+1)};break;}
 case 'groupDone': {if(!s.group||s.group.drawId!==a.drawId)fail('Diese Aktion ist nicht mehr offen.');s.history.unshift({kind:'group',title:s.group.title});s.group=null;break;}
 default:fail('Unbekannte Aktion.');
 }s.history=s.history.slice(0,100);s.revision++;return s;
}
