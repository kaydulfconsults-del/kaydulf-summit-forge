#!/bin/bash
# Rebuild site2/ from the downloaded live pages (site/) with the edited app script (app.js), then re-render the pages whose content changed.
set -e; cd "$(dirname "$0")"
rm -rf site2 && cp -r site site2
python3 - <<'PY'
import glob,re
old=open('app.orig.js').read(); new=open('app.js').read()
for f in glob.glob('site2/**/*.html',recursive=True):
    s=open(f).read(); assert s.count(old)==1,f; open(f,'w').write(s.replace(old,new))
s=open('site2/sitemap.xml').read()
m=re.search(r'<url><loc>https://kaydulfconsults.com/watch/submit/</loc>.*?</url>',s,re.S)
for p in ('/handled/','/insights/grow-tiktok-instagram-musician/'):
    if p not in s: s=s.replace(m.group(0),m.group(0)+m.group(0).replace('/watch/submit/',p))
open('site2/sitemap.xml','w').write(s)
PY
(node srv.js & echo $! > .pid); sleep 1; node prerender.js; kill $(cat .pid)
