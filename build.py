"""Build the GitHub Pages reading edition from approved public files only.

Python 3.11+. Needs curl for the online mode. Never reads submissions or credentials.
"""
import argparse
import concurrent.futures as futures
import hashlib
import html
import json
from pathlib import Path
import re
import shutil
from string import Template
import subprocess
import tempfile
import time

ROOT=Path(__file__).resolve().parent
HOST='https://soulmap.games/xunjiang/'
STORIES=('xb228a37a4','x19893daf3')
DATA={'PEOPLE':'window.PEOPLE=', 'WORKS':'const all=[{', 'FIVE':'window.MASTERS=', 'FEATURED':'let P=[{'}
ALLOWED=re.compile(r'(?:(?:(?:quiz/img|weave|look)/)?[\w-]+\.(?:avif|webp|jpg|png)|art/(?:thumbs/)?(?:story-)?x[0-9a-f]{9}\.webp|people28/[\w-]+\.(?:txt|woff2|jpg|webp)|guide/[\w-]+\.jpg|works19/[\w-]+\.webp|(?:p/(?:xb228a37a4|x19893daf3)/)?index\.html)')
def require(ok, message):
    if not ok: raise ValueError(message)

def verified_bytes(name,digest,source):
    require(ALLOWED.fullmatch(name) and re.fullmatch('[0-9a-f]{64}',digest),'Unexpected file '+name)
    if source:
        file=(source/name)
        require(not file.is_symlink() and file.resolve().is_relative_to(source),'Outside source')
        content=file.read_bytes()
    else:
        path=name.removesuffix('index.html')
        # A new transfer on every attempt avoids appending a partial response.
        # Keep the TLS checks, the origin and the expected SHA pinned throughout.
        command=['curl','-q','--fail','--silent','--show-error','--proto','=https','--compressed',
                 '--max-filesize','4000000','--connect-timeout','12','--max-time','42']
        for attempt in range(5):
            protocol=['--http1.1'] if attempt in (0,1,3) else []
            result=subprocess.run(command+protocol+[HOST+path],capture_output=True,timeout=50)
            if not result.returncode:
                content=result.stdout
                break
            if result.returncode not in (5,6,7,16,18,28,35,52,55,56,92) and not (
                     result.returncode==22 and re.search(rb'\b(?:429|50[0-9])\b',result.stderr)):
                break
            if attempt!=4:time.sleep(1.5*(2**attempt))
        if result.returncode:
            raise RuntimeError(f"Public asset unavailable ({result.returncode}) for {name}: "+result.stderr.decode(errors='replace')[:135])
    require(hashlib.sha256(content).hexdigest()==digest,'Public version changed for '+name)
    return content

def hydrate(dest,source,pins):
    # Verify the three approved HTML documents before requesting their static images.
    pages={k:verified_bytes(k,pins[k],source).decode('utf8')
           for k in ['index.html']+['p/'+x+'/index.html' for x in STORIES]}
    pending=sorted(set(pins)-pages.keys())
    def save(name):
        if not source:time.sleep(.18)
        content=verified_bytes(name,pins[name],source)
        path=dest/name
        path.parent.mkdir(exist_ok=True,parents=True)
        require(not path.exists(),'Path already exists')
        path.write_bytes(content)
    print('HTML verified. Checking',len(pending),'media files.',flush=True)
    with futures.ThreadPoolExecutor(max_workers=5)as pool:
        tasks={pool.submit(save,name):name for name in pending}
        try:
            for count,t in enumerate(futures.as_completed(tasks),1):
                t.result()
                if count%100==0:print('Verified media:',count,flush=True)
        except BaseException:
            for t in tasks:t.cancel()
            raise
    return pages

def extract(home):
    arrays={}
    for label,marker in DATA.items():
        require(home.count(marker)==1,'Changed public format for '+label)
        i=home.index(marker)+marker.index('=')+1
        arrays[label]=json.JSONDecoder().raw_decode(home[i:])[0]
    require([len(arrays[k])for k in DATA]==[472,575,5,5],'Review the new public counts')
    return arrays

def compile_home(data):
    source=ROOT/'src'
    def part(match):
        path=(source/match[1]).resolve()
        require(path.is_relative_to(source) and path.suffix in ('.css','.js'),'Bad include')
        return path.read_text(encoding='utf-8')
    template=(source/'index.html').read_text(encoding='utf-8')
    for _ in range(2):
        template=re.sub(r'@@INCLUDE:([a-z0-9./-]+)@@',part,template)
    for label,items in data.items():
        token='@@'+label+'@@'
        require(template.count(token)==1,'Check template '+label)
        raw=json.dumps(items,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
        template=template.replace(token,raw)
    require('@@INCLUDE:' not in template,'Missing part')
    return template

def normalize(page):
    # Keep the original public source hash check before any presentation changes.
    # If the source already contains this mobile layout, verify it instead of inserting it twice.
    for end,markup in (
        ('</head>', '<style id="card-mobile29">\n'+(ROOT/'src/story-phone.css').read_text(encoding='utf8')+'</style>\n'),
        ('</body>', '<script>\n'+(ROOT/'src/story-phone.js').read_text(encoding='utf8')+'</script>\n'),
    ):
        require(page.count(end)==1,'Unexpected story markup')
        if markup not in page:
            page=page.replace(end,markup+end)
    require(page.count('id="card-mobile29"')==1 and page.count("dialog.id='card-image29'")==1,'Check mobile story integration')
    return page.replace('href="/gongjiang/','href="https://soulmap.games/gongjiang/')

def build(dest,source):
    pins=json.loads((ROOT/'public-files.json').read_text())
    require(len(pins)==858,'Check the approved release')
    files=list((ROOT/'static').rglob('*'))
    require(not any(f.is_symlink() for f in files),'Unexpected symlink')
    shutil.copytree(ROOT/'static',dest)
    pages=hydrate(dest,source,pins)
    data=extract(pages['index.html'])
    (dest/'index.html').write_text(compile_home(data),encoding='utf8')
    (dest/'.nojekyll').touch()
    people={p['id']:p for p in data['PEOPLE']}
    works={w['id']:w for w in data['WORKS']}
    authors=set(w['pid'] for w in works.values())
    require(len(people)==472 and len(works)==575 and len(authors)==469 and authors<=people.keys(),'Unexpected catalogue')
    redirect=Template((ROOT/'src/redirect.html').read_text(encoding='utf8'))
    def write(rel,body):
        f=dest/rel/'index.html'
        require(not f.exists(),'Duplicate route '+rel)
        f.parent.mkdir(parents=True,exist_ok=True)
        f.write_text(body,encoding='utf8')
    # Preserve the official preview image choices, including works for which
    # a documentary photo or a separately licensed image must not be reused.
    previews={}
    for key,w in works.items():
        if w.get('photos') and not w.get('context') and not w.get('license'):
            image='works19/p'+w['photos'][0]+'.webp'
            require(image in pins and (dest/image).is_file(),'Unverified work preview')
            previews[key]=image
            previews.setdefault(w['pid'],image)
    def intro(rel,title,summary,fragment):
        target='../../#'+fragment
        image=previews.get(rel.removeprefix('works/'),'guide/hands.jpg')
        write(rel,redirect.substitute(title=html.escape(title),intro=html.escape(summary),image=HOST+image,
            href=html.escape(target),canonical=HOST+rel+'/',target=json.dumps(target)))
    for pid,p in people.items():
        require(re.fullmatch('x[0-9a-f]{9}',pid),'Invalid slug')
        rel='p/'+pid
        if pid in STORIES:
            write(rel,normalize(pages[rel+'/index.html']))
        else:
            intro(rel,p['name']+' · '+(p['craft'] or p['category']),p['province']+' · '+p['label']+'　'+p['intro'],'person='+pid)
        if pid in authors:
            intro('works/'+pid,p['name']+'的作品集',p['intro'],'view=works&author='+pid)
    for wid,w in works.items():
        require(re.fullmatch(r'[a-z0-9]{4}-[a-z0-9]{7}',wid),'Invalid work slug')
        intro('works/'+wid,w['title']+' · '+people[w['pid']]['name'],w['note'],'view=works&work='+wid)
    print('Built 472 profiles, 469 artist collections and 575 works.',flush=True)

def main():
    p=argparse.ArgumentParser()
    option=p.add_mutually_exclusive_group(required=True)
    option.add_argument('--source',type=Path,help='Path to the reviewed xunjiang public directory')
    option.add_argument('--online',action='store_true',help='Read the pinned public assets from the official HTTPS site')
    p.add_argument('--out',type=Path,default=ROOT/'_site')
    args=p.parse_args()
    out=args.out.absolute()
    require(not out.exists() and not out.is_symlink(),'Select a new output directory')
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out.parent,prefix='.site-') as d:
        tmp=Path(d)/'build'
        build(tmp,args.source.resolve() if args.source else None)
        from check import verify
        verify(tmp)
        tmp.rename(out)

if __name__=='__main__':main()

