"""Release checks for the public reading copy. No credentials and no network."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
import sys, re, subprocess, json

def require(ok,what):
    if not ok: raise ValueError(what)
class References(HTMLParser):
    def __init__(self):
        super().__init__();self.refs=[]
    def handle_starttag(self,tag,attrs):
        for key,value in attrs:
            if key in ('href','src','poster','srcset','data-src') and value and not value.startswith(('#','data:','mailto:','tel:','blob:')):
                self.refs.append(value.split(' ')[0])
def verify(site):
    htmls=list(site.rglob('*.html'))
    require(len(htmls)==1527,'unexpected page count: '+str(len(htmls)))
    require(not (site/'gongjiang').exists(),'intake belongs on the original server')
    home=(site/'index.html').read_text()
    require('@@INCLUDE:' not in home and 'https://soulmap.games/gongjiang/#pickup' in home,'pickup')
    require("const directoryURL=new URL('https://soulmap.games/xunjiang/')" in home,'share origin')
    require('/gongjiang/api/' not in home,'live APIs must use the live service')
    require('esc(label(p.batch))' not in home and home.count('esc(fileLabel(p))')>=2,'credential labels must use individual evidence')
    n=0;js=0;previews=[0,0]
    for p in htmls:
        rel=p.relative_to(site).as_posix()
        text=p.read_text()
        require('noindex' in text,'robots: '+rel)
        require(not re.search(r"""["']/gongjiang/|/Users/|/root/|localhost:|127\.0\.0\.1""",text),'unexpected URL in '+rel)
        if rel.startswith('works/') or (rel.startswith('p/') and 'location.replace(' in text):
            code=p.parent.name
            param='person' if rel.startswith('p/') else 'author' if code.startswith('x') else 'work'
            require(param+'='+code in text,'bad jump: '+rel)
            require('《《' not in text and '》》' not in text,'duplicated title quotes: '+rel)
            image=re.search(r'<meta property="og:image" content="https://soulmap.games/xunjiang/([^"]+)">',text)
            require(image and (site/image[1]).is_file(),'preview image: '+rel)
            if image[1]!='guide/hands.jpg':
                require(param!='person' and image[1].startswith('works19/'),'unexpected photo: '+rel)
                previews[int(param=='author')]+=1
            require('https://soulmap.games/xunjiang/'+rel.removesuffix('index.html') in text,'canonical: '+rel)
        else:
            for attrs,script in re.findall(r'<script([^>]*)>(.*?)</script>',text,re.S):
                if not script.strip(): continue
                if 'application/json' in attrs or 'application/ld+json' in attrs:
                    json.loads(script);continue
                result=subprocess.run(['node','--check','-'],text=True,input=script,capture_output=True)
                require(result.returncode==0,'invalid JS in '+rel+' '+result.stderr[:180]);js+=1
        tree=References();tree.feed(text)
        for ref in tree.refs:
            u=urlsplit(urljoin('https://example.org/xunjiang/'+rel,ref))
            if u.netloc!='example.org': continue
            require(u.path.startswith('/xunjiang/'),'non-site reference: '+rel+' '+ref[:90])
            dest=site/u.path.removeprefix('/xunjiang/')
            if dest.is_dir():dest=dest/'index.html'
            require(dest.is_file(),rel+' -> '+ref[:90])
            n+=1
    for f in site.rglob('*'):
        require(not f.is_symlink(),'symlink')
        if f.is_file():require(f.suffix in {'.html','.json','.woff2','.webp','.avif','.svg','.png','.jpg','.txt'} or f.name=='.nojekyll','unapproved file '+f.name)
    for p in (site/'regions261215').glob('*.json'):json.loads(p.read_text())
    require(previews==[120,87],'Check work and collection preview coverage')
    print('Verified 120 work photos and 87 collection preview photos.')
    print(f'Checked {len(htmls)} HTML files, {n} static links and {js} distinct script blocks.')
if __name__=='__main__':verify(Path(sys.argv[1] if len(sys.argv)>1 else '_site'))

