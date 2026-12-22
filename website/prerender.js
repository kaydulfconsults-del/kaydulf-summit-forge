// Re-renders chosen pages' content (for search engines) using the site's own __kdf.render, like the original prerender step.
const { chromium } = require('playwright'); const fs=require('fs');
const JOBS=[['home','/','index.html'],['note-release-rollout-checklist','/insights/release-rollout-checklist/','insights/release-rollout-checklist/index.html'],['note-single-rollout','/insights/single-rollout/','insights/single-rollout/index.html'],['handled','/handled/','about/index.html'],['note-grow-tiktok-instagram-musician','/insights/grow-tiktok-instagram-musician/','insights/release-rollout-checklist/index.html'],['insights','/insights/','insights/index.html']];
const escA=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
(async()=>{const b=await chromium.launch();
for(const [key,url,tpl] of JOBS){const c=await b.newContext();await c.addInitScript(()=>{window.KDF_PRERENDER=true});await c.route(/^https:\/\//,r=>r.abort());
 const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',key,e.message));await p.goto('http://localhost:8811/'+tpl.replace(/index\.html$/,''));  // open the template page; __kdf.render(key) switches to the target route itselfawait p.waitForTimeout(400);
 const out=await p.evaluate(k=>window.__kdf.render(k),key);
 let s=fs.readFileSync(__dirname+'/site2/'+tpl,'utf8');
 const a=s.indexOf('<main id="app" tabindex="-1">'),z=s.indexOf('</main>',a);if(a<0||z<0)throw new Error('no main in '+tpl);
 s=s.slice(0,a)+'<main id="app" tabindex="-1">'+out.html+s.slice(z);
 const U='https://kaydulfconsults.com'+url,T=escA(out.seo.title),D=escA(out.seo.desc);
 s=s.replace(/<title>[^<]*<\/title>/,`<title>${T}</title>`).replace(/(<meta name="description" content=")[^"]*/,`$1${D}`).replace(/(<link rel="canonical" href=")[^"]*/,`$1${U}`)
  .replace(/(<meta property="og:url" content=")[^"]*/,`$1${U}`).replace(/(<meta property="og:title" content=")[^"]*/,`$1${T}`).replace(/(<meta property="og:description" content=")[^"]*/,`$1${D}`)
  .replace(/(<meta name="twitter:title" content=")[^"]*/,`$1${T}`).replace(/(<meta name="twitter:description" content=")[^"]*/,`$1${D}`);
 const dest=__dirname+'/site2'+url+'index.html';fs.mkdirSync(require('path').dirname(dest),{recursive:true});fs.writeFileSync(dest,s);console.log('wrote',url,out.html.length,'|',out.seo.title);await c.close();}
await b.close();})();
