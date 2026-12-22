const http=require('http'),fs=require('fs'),path=require('path');const ROOT=__dirname+'/site2';
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=ROOT+p+(p.endsWith('/')?'index.html':'');
 if(p==='/handled/'&&!fs.existsSync(f))f=ROOT+'/about/index.html';
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end('nf');}
 r.writeHead(200,{'Content-Type':{html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',xml:'application/xml'}[path.extname(f).slice(1)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8811);
