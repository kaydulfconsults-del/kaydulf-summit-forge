const { chromium } = require('playwright'); const fs=require('fs'); const [mode,a,z]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/v.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
if(mode==='test'){for(const t of [2.6,5,11.5,17.6,22.8,28.6,32.4,36]){await p.evaluate(t=>render(t),t);await p.screenshot({path:`t${t}.png`});}}
else{fs.mkdirSync(__dirname+'/fr',{recursive:true});for(let f=+a;f<+z;f++){await p.evaluate(t=>render(t),f/30);await p.screenshot({path:`${__dirname}/fr/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}}
await b.close();})();
