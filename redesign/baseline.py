"""Snapshot every sitemap URL so before and after can be compared.
Usage: python redesign/baseline.py <base-url> <out.json>   (URL list always comes from the live sitemap)"""
import json, re, sys, html, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
LIVE = 'https://www.compoundingwins.com'
base, out = sys.argv[1].rstrip('/'), sys.argv[2]
def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (baseline)'}), timeout=60)
        return r.status, r.geturl(), r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e: return e.code, u, e.read().decode('utf-8', 'replace')
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.title=''; s.meta={}; s.canon=None; s.heads=[]; s.links=set(); s.ids=[]; s.ld=[]; s.text=[]; s.img=0; s.tags={}; s.st=[]; s.cur=None
    def handle_starttag(s, t, a):
        a=dict(a); s.tags[t]=s.tags.get(t,0)+1
        if t=='meta' and (a.get('name') or a.get('property')): s.meta[a.get('name') or a['property']]=a.get('content')
        if t=='link' and a.get('rel')=='canonical': s.canon=a.get('href')
        if a.get('id'): s.ids.append(a['id'])
        if t=='a' and a.get('href'):
            h=a['href'].replace(LIVE,'').replace(base,'')
            if h.startswith(('/','#')): s.links.add(h)
        if t in('script','style','title','template','noscript'): s.st.append((t,a.get('type')))
        if t in('h1','h2','h3','h4'): s.cur=[t,'']
    def handle_endtag(s, t):
        if s.st and s.st[-1][0]==t: s.st.pop()
        if s.cur and s.cur[0]==t: s.heads.append([t,' '.join(s.cur[1].split())]); s.cur=None
    def handle_data(s, d):
        if s.st:
            if s.st[-1][0]=='title' and not s.title: s.title=d
            if s.st[-1][1]=='application/ld+json': s.ld.append(d)
            return
        s.text.append(d)
        if s.cur: s.cur[1]+=d
def snap(path):
    code, final, body = get(base+path); p=P(); p.feed(body); txt=' '.join(' '.join(p.text).split())
    ld=[]
    for x in p.ld:
        try: ld.append(json.loads(x))
        except ValueError: ld.append(x)
    return path, dict(status=code, final=final.replace(base,''), title=html.unescape(p.title), description=p.meta.get('description'), canonical=p.canon, robots=p.meta.get('robots'),
        h1=[h[1] for h in p.heads if h[0]=='h1'], headings=p.heads, jsonld=ld, words=len(txt.split()), text=txt, internal_links=sorted(p.links), ids=p.ids, tags=p.tags)
sm=get(LIVE+'/sitemap.xml')[2]
paths=sorted({re.sub('^'+re.escape(LIVE),'',u) or '/' for u in re.findall(r'<loc>([^<]+)</loc>', sm)})
with ThreadPoolExecutor(6) as ex: res=dict(ex.map(snap, paths))
json.dump(res, open(out,'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(res),'pages', {c:sum(r['status']==c for r in res.values()) for c in {r['status'] for r in res.values()}})
for k,v in res.items(): print(v['status'],k,v['words'],'words', len(v['jsonld']),'ld', 'h1:',v['h1'])
