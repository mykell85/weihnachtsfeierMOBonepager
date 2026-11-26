import {readFileSync,existsSync} from 'node:fs';import {execFileSync} from 'node:child_process';
for(const f of ['public/app.js','public/launch.js','public/game.js','public/pools.js','netlify/functions/state.mjs'])execFileSync(process.execPath,['--check',f],{stdio:'inherit'});
for(const f of ['index.html','style.css','assets/winterdorf.webp','assets/reindeer.svg','assets/mug.svg','assets/tree.svg','assets/star.svg','assets/gift.svg','assets/bells.svg','assets/trophy.svg'])if(!existsSync('public/'+f))throw Error('Fehlt: '+f);
console.log('Quellcode und Assets geprüft.');
