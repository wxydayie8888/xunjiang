"""Release checks for the public reading copy. No credentials and no network."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
import sys, re, subprocess, json, hashlib

def require(ok,what):
    if not ok: raise ValueError(what)

class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs=[]
    def handle_starttag(self,tag,attrs):
        for key,value in attrs:
            if key in ('href','src','poster','srcset','data-src') and value and not value.startswith(('#','data:','mailto:','tel:','blob:')):
                for item in (value.split(',') if key=='srcset' else [value]):
                    if item.strip(): self.refs.append(item.strip().split()[0])

def check_urls(text,rel):
    # Only the public, unauthenticated live directory may be queried. Private
    # services, pickup, intake and removal continue on the original site.
    clean=re.sub(r'/gongjiang/api/editions(?=[\x22\x27`])','',text)
    require('/gongjiang/api/' not in clean and not re.search(
        r"""["']/gongjiang/|/Users/|/root/|localhost:|127\.0\.0\.1|/gongjiang/(?:review|admin)|/gongjiang/p/[0-9a-f]{32}""",clean),
        'unexpected URL in '+rel)
    if '/gongjiang/api/' in text:
        require('https://soulmap.games/gongjiang/api/editions' in text and
                re.search(r"""credentials\s*:\s*["']omit["']""",text) and
                re.search(r"""cache\s*:\s*["']no-store["']""",text),'live catalogue configuration: '+rel)

def js_valid(content,rel):
    result=subprocess.run(['node','--check','-'],text=True,input=content,capture_output=True)
    require(result.returncode==0,'invalid JS in '+rel+' '+result.stderr[:180])

def verify(site):
    from build import ROOT,STORY_FILES,verify_set,extract
    pins=json.loads((ROOT/'public-files.json').read_text())
    verify_set(pins)
    for name,digest in pins.items():
        if name in STORY_FILES:
            body=(site/name).read_text()
            require(body.count('id="card-mobile29"')==1 and
                    body.count("dialog.id='card-image29'")==1,'mobile story '+name)
        else:
            require(hashlib.sha256((site/name).read_bytes()).hexdigest()==digest,'Changed release file '+name)
    htmls=list(site.rglob('*.html'))
    require(len(htmls)==1532 and (site/'cooperate/index.html').is_file(),'unexpected page count: '+str(len(htmls)))
    require(not (site/'gongjiang').exists(),'intake belongs on the original server')
    home=(site/'index.html').read_text()
    atlas=(site/'atlas.html').read_text()
    bundles=sorted((site/'at36').glob('*.js'))
    expected={'at36/'+b.name for b in bundles}
    def scripts(text):
        return re.findall(r"""<script\b[^>]*\bsrc=["'](?:\./)?([^"']+)["']""",text)
    order=scripts(atlas)
    require(len(order)==4 and set(order)==expected and order==scripts(home),'atlas and homepage scripts')
    require('@@INCLUDE:' not in home and '<nav id="nav"' in home and all(
        'data-view="'+v+'"' in home for v in ('map','book','works','plan')),'homepage atlas navigation')
    require('<main id="app">' in home and '<canvas class="quick27"' in home and
            '全国乡村工匠地图' in home,'homepage map')
    require('https://soulmap.games/gongjiang/api/editions' in home,'homepage public directory')
    data='\n'.join(b.read_text() for b in bundles)
    require(re.search(r"""["'](?:(?:\.\.?/|/xunjiang/)|https://(?:wxydayie8888.github.io|soulmap.games)/xunjiang/)?en/""",home+'\n'+data),
            'English edition link in atlas or project article')
    records=extract(data)
    require("const directoryURL=new URL('https://soulmap.games/xunjiang/')" in data,'share origin')
    require('esc(label(p.batch))' not in data and data.count('esc(fileLabel(p))')>=2,'credential labels must use individual evidence')
    require('https://soulmap.games/gongjiang/api/editions' in atlas,'live public directory handoff')
    for name in pins:
        if name.startswith('at36/'):require(name in atlas or name in data,'unused atlas file '+name)
    for name in ('plan/index.html','en/plan/index.html'):
        page=(site/name).read_text()
        require(page.count('class="entry"')==40 and 'id="voices"' in page,'public ambassador list '+name)
    for name in ('en/index.html','en/plan/index.html'):
        page=(site/name).read_text()
        require('<html lang="en">' in page and not re.search('[\u3400-\u9fff]',page.replace('中文版','')),'language '+name)
    entries=json.loads((site/'en/en.json').read_text())
    require(len(entries)==472 and {e['id'] for e in entries}=={p['id'] for p in records['PEOPLE']},'English catalogue IDs')
    for row in entries:
        require(set(row)=={'name','id','province','category','region','craft','image','work','workImage'} and
                all(type(v) is str and not re.search('[\u3400-\u9fff]',v) for v in row.values()),'unexpected English catalogue fields')
        for key in ('image','workImage'):
            if row[key]:require(row[key] in pins and row[key].endswith('.webp'),'English image reference')
    n=0;js=0;previews=[0,0]
    def check_ref(rel,ref):
        u=urlsplit(urljoin('https://example.org/xunjiang/'+rel,ref))
        if u.netloc!='example.org':return 0
        require(u.path.startswith('/xunjiang/'),'non-site reference: '+rel+' '+ref[:90])
        dest=site/u.path.removeprefix('/xunjiang/')
        if dest.is_dir():dest=dest/'index.html'
        require(dest.is_file(),rel+' -> '+ref[:90])
        return 1
    for p in htmls:
        rel=p.relative_to(site).as_posix()
        text=p.read_text()
        require('noindex' in text,'robots: '+rel)
        check_urls(text,rel)
        if rel.startswith('works/') or (rel.startswith('p/') and rel not in STORY_FILES):
            code=p.parent.name
            param='person' if rel.startswith('p/') else 'author' if code.startswith('x') else 'work'
            require(param+'='+code in text and 'location.replace(' in text,'bad jump: '+rel)
            require('《《' not in text and '》》' not in text,'duplicated title quotes: '+rel)
            image=re.search(r'<meta property="og:image" content="https://soulmap.games/xunjiang/([^"]+)">',text)
            require(image and (site/image[1]).is_file(),'preview image: '+rel)
            if image[1]!='guide/hands.jpg':
                require(param!='person' and image[1].startswith('works19/'),'unexpected photo: '+rel)
                previews[int(param=='author')]+=1
            require('https://soulmap.games/xunjiang/'+rel.removesuffix('index.html') in text,'canonical: '+rel)
        else:
            for attrs,script in re.findall(r'<script([^>]*)>(.*?)</script>',text,re.S):
                if not script.strip():continue
                if 'application/json' in attrs or 'application/ld+json' in attrs:
                    json.loads(script);continue
                js_valid(script,rel);js+=1
        tree=References();tree.feed(text)
        for ref in tree.refs:n+=check_ref(rel,ref)
    for f in site.rglob('*'):
        require(not f.is_symlink(),'symlink')
        if not f.is_file(): continue
        rel=f.relative_to(site).as_posix()
        require(f.suffix in {'.html','.json','.woff2','.webp','.avif','.svg','.png','.jpg','.txt','.css','.js'} or f.name=='.nojekyll','unapproved file '+f.name)
        if f.suffix in ('.css','.js'):
            require(rel in pins,'extra JS/CSS file: '+rel)
            text=f.read_text()
            check_urls(text,rel)
            if f.suffix=='.js':
                js_valid(text,rel)
                js+=1
            else:
                for _,ref in re.findall(r"""url\(\s*(["']?)([^'")]+)\1\s*\)""",text):
                    if not ref.startswith(('data:','#')):n+=check_ref(rel,ref)
    for p in (site/'regions261215').glob('*.json'):json.loads(p.read_text())
    require(previews==[120,87],'Check work and collection preview coverage')
    print('Verified 120 work photos and 87 collection preview photos.')
    print(f'Checked {len(htmls)} HTML files, {n} static links and {js} distinct script blocks.')
if __name__=='__main__':verify(Path(sys.argv[1] if len(sys.argv)>1 else '_site'))
