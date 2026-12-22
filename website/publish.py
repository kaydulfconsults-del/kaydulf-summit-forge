"""Publish site2/ (and worker.js) to Cloudflare: uploads changed files to KV as f/<sha1>, updates MANIFEST, redeploys the Worker (keeps its secret)."""
import json,hashlib,glob,os,re,requests
A='b31bb0cf1331133bc375e1ce17666127'; NS='95941268f885484ea168093f19d304d2'; HERE=os.path.dirname(os.path.abspath(__file__))
S=requests.Session(); S.verify='/root/.ccr/ca-bundle.crt'; S.headers['Authorization']='Bearer proxy-injected'
KV=f'https://api.cloudflare.com/client/v4/accounts/{A}/storage/kv/namespaces/{NS}'
M=json.load(open(f'{HERE}/manifest.json')); n=0
for f in sorted(glob.glob(f'{HERE}/site2/**/*',recursive=True)):
    if os.path.isdir(f): continue
    path=f[len(f'{HERE}/site2'):]; data=open(f,'rb').read(); key='f/'+hashlib.sha1(data).hexdigest()
    if path in M and M[path][0]==key: continue
    ct=M[path][1] if path in M else ('text/html; charset=utf-8' if path.endswith('.html') else 'application/octet-stream')
    r=S.put(f'{KV}/values/{key}',files={'value':('v',data,ct),'metadata':(None,json.dumps({'ct':ct}))}); assert r.json().get('success'),r.text[:200]
    M[path]=[key,ct]; n+=1
w=open(f'{HERE}/worker.js').read(); m=re.search(r'const MANIFEST = (\{.*?\});\n',w,re.S)
w=w[:m.start(1)]+json.dumps(M,separators=(',',':'))+w[m.end(1):]
meta={'main_module':'worker.js','compatibility_date':'2024-09-23','bindings':[{'type':'kv_namespace','name':'SITE','namespace_id':NS}],'keep_bindings':['secret_text']}
d=S.put(f'https://api.cloudflare.com/client/v4/accounts/{A}/workers/scripts/kaydulf-site',files={'metadata':(None,json.dumps(meta),'application/json'),'worker.js':('worker.js',w.encode(),'application/javascript+module')}).json()
assert d.get('success'),d.get('errors')
json.dump(M,open(f'{HERE}/manifest.json','w')); print(f'published: {n} files uploaded, worker deployed, {len(M)} files live')
