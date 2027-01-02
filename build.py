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

MIRROR='https://wxydayie8888.github.io/xunjiang/'
STORY_FILES={'p/'+slug+'/index.html' for slug in STORIES}
# Locked aggregate of the original 855 public image/font hashes. Only identical
# bytes from the previous Pages build can be used as a cache. All current HTML,
# JS, CSS, JSON, and atlas resources are fetched from the official origin.
LEGACY_SHA='d7b892dd291af6d5db659312ae91560bf32a428d9bc953ea0d31399af5dcac15'
ENTRY={'index.html','atlas.html','plan/index.html','en/index.html','en/plan/index.html'}
CURRENT=ENTRY | STORY_FILES | {'en/en.json','en/enmap.js','en/enmap.css','read36/page.css','read36/page.js'}
ASSET=re.compile(r'at36/(?:(?:directory|guide|patterns|records)-[a-f0-9]{12}\.js|seal-[a-f0-9]{12}\.svg|design-[a-f0-9]{12}\.css|texture-[a-f0-9]{12}\.webp)')

VOICE=re.compile(r'read36/voice41-([0-9a-f]{12})[.](?:webp|css)')
def verify_set(pins):
    require(isinstance(pins,dict) and CURRENT<=pins.keys(),'Missing release entries')
    for k,v in pins.items():
        require((k in CURRENT or ALLOWED.fullmatch(k) or ASSET.fullmatch(k) or VOICE.fullmatch(k)) and
                re.fullmatch('[0-9a-f]{64}',v),'Unexpected file '+k)
    atlas={k for k in pins if ASSET.fullmatch(k)}
    require(len(atlas)==18 and all(k.split('-')[1].split('.')[0]==pins[k][:12] for k in atlas),
            'Unexpected atlas payload')
    expected={'directory','guide','patterns','records','seal','design','texture'}
    require({k[5:].split('-')[0] for k in atlas}==expected and
            sum(k.endswith('.webp') for k in atlas)==12,'Unexpected atlas contents')
    plates={k for k in pins if VOICE.fullmatch(k)}
    require(len(plates)==83 and sum(k.endswith('.webp') for k in plates)==82 and
            all(VOICE.fullmatch(k)[1]==pins[k][:12] for k in plates),'Unexpected Huanqing artwork')
    legacy={k:v for k,v in pins.items() if k not in CURRENT and k not in atlas and k not in plates}
    require(len(legacy)==855 and hashlib.sha256(json.dumps(legacy,sort_keys=True,
            separators=(',',':')).encode()).hexdigest()==LEGACY_SHA,'Review the original 855 media assets')
    return set(legacy)

def verified_bytes(name,digest,source,cache=False):
    if source:
        path=source/name
        require(not path.is_symlink() and path.resolve().is_relative_to(source),'Outside source')
        content=path.read_bytes()
    else:
        route=name.removesuffix('index.html')
        cmd=['curl','-q','--fail','--silent','--show-error','--proto','=https','--compressed',
             '--max-filesize','4000000','--connect-timeout','12','--max-time','42']
        # Never follow a redirect or supply credentials. Check each response
        # independently. A cache error or stale file falls back to the origin.
        content=None
        if cache:
            try:
                response=subprocess.run(cmd+['--connect-timeout','4','--max-time','9',MIRROR+route],
                                        capture_output=True,timeout=12)
                if not response.returncode and hashlib.sha256(response.stdout).hexdigest()==digest:
                    return response.stdout
            except subprocess.TimeoutExpired:
                pass
        for attempt in range(5):
            protocol=['--http1.1'] if attempt in (0,1,3) else []
            try:
                result=subprocess.run(cmd+protocol+[HOST+route],capture_output=True,timeout=50)
            except subprocess.TimeoutExpired:
                result=subprocess.CompletedProcess(cmd,28,b'',b'Timeout')
            if not result.returncode:
                content=result.stdout
                break
            if result.returncode not in (5,6,7,16,18,28,35,52,55,56,92) and not (
                    result.returncode==22 and re.search(rb'\b(?:429|50[0-9])\b',result.stderr)):
                break
            if attempt<4: time.sleep(1.5*(2**attempt))
        if content is None:
            raise RuntimeError(f'Public asset unavailable ({result.returncode}) for {name}: '+
                               result.stderr.decode(errors='replace')[:135])
    require(hashlib.sha256(content).hexdigest()==digest,'Public version changed for '+name)
    return content

def hydrate(dest,source,pins):
    legacy=verify_set(pins)
    def save(name):
        path=dest/name
        path.parent.mkdir(exist_ok=True,parents=True)
        require(not path.exists(),'Path already exists: '+name)
        if not source: time.sleep(.1)
        path.write_bytes(verified_bytes(name,pins[name],source,cache=name in legacy or bool(VOICE.fullmatch(name))))
    # Validate the current release before downloading the legacy assets.
    with futures.ThreadPoolExecutor(max_workers=6) as pool:
        for label,files in [('v36',set(pins)-legacy),('media',legacy)]:
            tasks={pool.submit(save,name):name for name in sorted(files)}
            try:
                for count,t in enumerate(futures.as_completed(tasks),1):
                    t.result()
                    if count%100==0 or count==len(files):
                        print('Verified',label,count,flush=True)
            except BaseException:
                for t in tasks:t.cancel()
                raise


def extract(home):
    arrays={}
    for label,marker in DATA.items():
        require(home.count(marker)==1,'Changed public format for '+label)
        i=home.index(marker)+marker.index('=')+1
        arrays[label]=json.JSONDecoder().raw_decode(home[i:])[0]
    require([len(arrays[k])for k in DATA]==[472,575,5,5],'Review the new public counts')
    return arrays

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
    verify_set(pins)
    files=list((ROOT/'static').rglob('*'))
    require(not any(f.is_symlink() for f in files),'Unexpected symlink')
    shutil.copytree(ROOT/'static',dest)
    hydrate(dest,source,pins)
    bundles=sorted((dest/'at36').glob('*.js'))
    require(len(bundles)==4,'Review atlas script count')
    data=extract('\n'.join(f.read_text(encoding='utf8') for f in bundles))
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
            f=dest/rel/'index.html'
            f.write_text(normalize(f.read_text(encoding='utf8')),encoding='utf8')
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

