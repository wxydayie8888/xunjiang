window.PEOPLE=@@PEOPLE@@;
window.PORTRAITS=["x8bf1528ef","x0530703ba","x48ea70889","x3ba1233cf","xa243f61ec","x42763e2cb","xf720fef27","x7cacf9c49","x290e27aec","xed099585e","x8e583a2c6","x6f2630ab7","x19893daf3","xada850fd2","xecddf1472","x1cacf1369","xe053f1a6e","xb81a9f072","x42d245027","x6889b28a9","xabe66d02a","xe09c859f6","x8107da88a","x2f9235114","x7e42a1dde","x0ea420261","xc45fb2bd3","xc2372bb0a","xa7d36ab3b","xdf88e2f65","xf4d358e03","x09c45c747","x9720fee53","x2e3b19db0","x76617b300","xb0dfab8d7","xb91016c55","x137c572ae","x59cf88cb4","xe6cd2addd","xd1932cfcb","x31cc60a2b","x4e59e5d47","xba17e6aa4","xbf7f9ad02","x003b20087","x5c3e478fa","x1af78c189","xc3547f366","xd5bc56c20","xb9002c407","x8aa92ebde","x8d9a2677f","x62dc3f4e7","x60b6b9666","x34135d9b1","x16379f2ed","x6d55eb4e4","x58c97f0d0","x5579331f9","xdfbebc1a4","xfe0c1d25b","x11f42497a","xaaafe628e","x47af2bf8e","x190ef1244","x4dff2e161","x740e994be","x669ab8f95","x5b2d25ec7","xd34408c7f","xe46f629d6","x121cd0033","x6d5b6a1b0","x9e8853b5b","xaa11d61ee","xb9e89af08","x492c7ddca","xdda233350","x6f3ade027","xeb2317992","x805650aeb","x95d09a8a7","x31451e2c0","x0002bc94f","xa95998428","xa6fe425b1","xedf084c2f","x2cd32e272","x4c3ce21f8","x2f3c55c74","xaca068dea","x6cbe5555c","xe58b7b053","xafc338ef9","x8c370d987","xb205878cf","x5b08bfe4f","x4906fd493","xb0f27bb5b","x4a69f5804","x320a39097","x815a6f7bf","x1f171e677","x33acdf9f0","x90a7f4c0c","x8f9791989","x26eefd9ee","x5d331123d","x2ecc6e88c","xd2d7a3b43","x99a4f983c","x4f421526e","x6d5700aaf","x58ac174a1","x545b9ae83","x49080ab9b","xa5dd3b1a8","x4e72f4f06","x9482f88cb","x8083f818f","x93126bbf4","xb9803f670","xc07ff4b85","xbf8520111","x06e801f5a","x36c206330","x0f2b4c7c9","x10711c560","x9136260cb","x4f39913bd","x1776f0969","x46ae31336","xd11c0281b","x60b75a6d1","xc8b82df8a","xe14dfb0e6","xa228e2ac6","xb960cbae5","x488f3ca47","x1c8cba5b9","xf99020c00","xe90234296","x931a4190b","xe79e3eeb4","xb1038b8c1","x6f456c57d","x30442e8eb","x7a5f05763","x9c194b892","x6eb880586","x0d29ab31b","x71c07db6d","xe3e2707ea","xdf433b824"].map(id=>window.PEOPLE.find(p=>p.id===id));
P=window.PEOPLE
painted=window.PORTRAITS||[]
pictures=window.WEAVE
ready=Promise.all(Thread.textures.map(k=>new Promise(resolve=>{
 const image=new Image()
 image.onload=()=>{imgs[k]=image;resolve()}
 image.onerror=resolve;image.src=pictures[k]||'weave/'+k+'.jpg'
})))
try{fav=JSON.parse(localStorage.getItem('xj:stars')||'[]');fav=Array.isArray(fav)?[...new Set(fav)].filter(id=>P.some(p=>p.id===id)):[]}catch{}
try{seen=JSON.parse(localStorage.getItem('xj:recent')||'[]').filter(id=>!!byID(id)).slice(0,5)}catch{}
Works=(()=>{
 const all=@@WORKS@@, size=12
 const references={
 "x8daccf4bd": {
  "source": "中国发明专利（Google Patents 收录）",
  "url": "https://patents.google.com/patent/CN106898336B/zh",
  "title": "U型吉他头",
  "note": "黄韶羡在《一种U型吉他头》的专利文献中列为发明人。",
  "kind": "技艺资料"
 },
 "xb1fb2f7b4": {
  "source": "国家知识产权局专利文献",
  "url": "https://patentimages.storage.googleapis.com/06/7d/84/7c5f46c119ead5/CN102559465B.pdf#page=1",
  "title": "《绵柔型白酒摘酒的方法》",
  "note": "张炼是这项酿酒专利的七位共同发明人之一。",
  "kind": "技艺资料"
 },
 "x2277718aa": {
  "source": "全国标准信息公共服务平台",
  "url": "https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D8261DD3A7E05397BE0A0AB82A",
  "title": "国家标准《文房四宝 墨锭》",
  "note": "汪国平是这项墨锭国家标准的八位主要起草人之一，标准于2018年实施。",
  "kind": "技艺资料"
 },
 "x5d9b75ece": {
  "source": "中国新闻网",
  "url": "https://www.chinanews.com/sh/2025/03-11/10381486.shtml",
  "title": "故乡茶博园采制茶体验",
  "note": "吴永英带领故乡茶博园的接待团队，游客能在园里采茶、制茶、品新茶，还能尝到随节气变化的茶食。",
  "kind": "体验项目"
 },
 "xf5f270e6c": {
  "source": "重庆市开州区人民政府",
  "url": "https://www.cqkz.gov.cn/zwgk_238/zfxxgkml/jytabl/zxwytabl/202507/t20250723_14839888_wap.html",
  "title": "三合竹编职业培训项目",
  "note": "袁定灿的技能大师工作室团队和培训机构的专家一起，把三合竹编编入职业技能培训项目。",
  "kind": "技艺资料"
 },
 "xeb390c692": {
  "source": "央视财经（新浪转载）",
  "url": "https://finance.sina.com.cn/wm/2026-03-28/doc-inhsnkfm8002814.shtml",
  "title": "高晟咖啡庄园体验之旅",
  "note": "高洁设计了这趟保山咖啡之旅，果子熟时，游客可以在庄园里亲手摘下咖啡鲜果。",
  "kind": "体验项目"
 },
 "x5d331123d": {
  "title": "积石山非遗就业工坊",
  "kind": "传习记录",
  "note": "马尕主麻在当地创办了就业工坊。第一批学徒共十二人，有汉族、回族和保安族青年。",
  "url": "https://www.sohu.com/a/975371009_119038",
  "source": "中国青年网"
 },
 "xc546d8ac7": {
  "title": "七台河非遗进校园",
  "kind": "传习记录",
  "note": "2022年，王启兵举办了四期传承人培训班，还与七台河市职业学院合作，把非遗带进校园。",
  "url": "https://m.dutenews.com/n/article/7244316?r=1",
  "source": "读特"
 },
 "x8d4709966": {
  "title": "蓬溪县柏波麦秆画专业合作社图录",
  "kind": "所在合作社",
  "note": "县政府图录中有浮雕、立体画和团扇，可以看看麦秆的不同用法。图录没有注明柏晓琴的个人作品。",
  "url": "https://www.pengxi.gov.cn/phone/articshow/25e50e67b41c4f14b33f064f7ecf80f0.html",
  "source": "蓬溪县人民政府"
 }
}

 const people=new Map(P.map(p=>[p.id,p])), grouped=new Map(), index=new Map()
 const norm=t=>simplify(t).replace(/[《》“”「」,，、•：:]/g,'')
 const person=w=>people.get(w.pid), series=p=>grouped.get(p.id)||[]
 const craft=w=>w.craft||person(w).craft||person(w).category
 const cat=w=>w.category||person(w).category
 const labelName=w=>w.title.replace(/[《》]/g,'')
 for(const w of all){
  const p=person(w)
  if(!grouped.has(w.pid))grouped.set(w.pid,[])
  grouped.get(w.pid).push(w)
  index.set(w.id,norm([w.title,w.kind,p.name,p.province,p.city,p.county,cat(w),craft(w),...(w.craft?[]:p.tags),w.craft?'':shortcuts(p),w.note,w.press?.label,w.source].join('|')))
 }
 const hasPics=all.some(w=>w.photos?.length)
 const texture=w=>['bloom','reed','ikat','chevron','ember'][parseInt(w.id.slice(-3),16)%5]
 const get=id=>all.find(w=>w.id===id)
 const savedKey='xj:works:v1'
 let kept=new Set()
 function loadKept(){try{let ids=JSON.parse(localStorage.getItem(savedKey)||'[]');if(Array.isArray(ids))kept=new Set(ids.filter(get))}catch{}}
 loadKept()
 const keywords=p=>series(p).map(w=>[w.title,norm(w.title),craft(w)].join('|')).join('|')
 const region=w=>[...new Set([person(w).province,person(w).city,person(w).county].filter(Boolean))].join(' · ')
 const matches=(w,q)=>q.every(t=>index.get(w.id).includes(norm(t)))
 function visible(){
  const q=splitQuery(s.q),named=P.some(p=>norm(p.name)===norm(s.q))
  return all.filter(w=>{
   const p=person(w)
   return (!s.p||s.p===p.province)&&(!s.c||s.c===p.city)&&(!s.d||s.d===p.county)&&(!s.cat||s.cat===cat(w))&&(s.b==='全部'||s.b===p.batch)&&
    (!s.author||s.author===w.pid)&&(!named||norm(p.name)===norm(s.q))&&acceptsQuery(p)&&matches(w,q)&&(!s.pick||(s.pick==='saved'?kept.has(w.id):s.pick==='photo'?w.photos?.length&&!w.context:s.pick==='site'?w.context:s.pick==='press'?w.press?.kind==='作品图':s.pick==='process'?w.press&&w.press.kind!=='作品图':s.pick==='source'?w.url||w.press:s.pick==='named'?w.title.startsWith('《')&&!['参演剧目','演奏曲目'].includes(w.kind)&&w.title.endsWith('》')&&!w.title.includes('题材'):true))
  })
 }
 const img=(i,small=false)=>{
  const f='p'+i+(small?'-s':'')+'.webp'
  return window.workFiles?.[f]||'works19/'+f
 }
 const tiny=w=>w.photos?`<img loading="lazy" src="${img(w.photos[0],true)}" alt="">`:''
 const marker=w=>`<span class="wk-fringe" aria-hidden="true" style="--swatch:var(--fx-${texture(w)})"></span>`
 const kind=w=>w.kind==='据图拟题'?'画面描述':w.kind
 const total=ws=>`${ws.length} 条记录　${new Set(ws.map(w=>w.pid)).size} 位老师`
 function tile(w){
  let p=person(w)
  return `<article class="wk-card ${w.license?'ed-license':''} ${w.photos?'wk-has-img':''}"><button data-work="${w.id}">
    ${w.photos?`<span class="wk-cover">${tiny(w)}</span>`:'' }
    <span class="wk-cardtext"><span class="wk-kicker"><span>${esc(p.province)} · ${esc(craft(w))}</span><small>${esc(kind(w))}</small></span>
    <strong>${esc(labelName(w))}</strong>
    <span class="wk-desc">${esc(w.note)}</span>
    <span class="wk-by">${esc(p.name)}<small>${w.context?'工程实景':w.photos?w.photos.length+' 张实拍':w.press?(w.press.kind==='作品图'?'原文看图':esc(w.press.kind)):w.url?'附出处':'赏读'} ${icon('arrow')}</small></span></span>
   </button>${rights(w,0,true)}</article>`
 }
 const scenes={"xb81a9f072":[{"key":"3216","caption":"捏塑黄土人物"}],"x0c1e75c7f":[{"key":"3061","caption":"青瓷拉坯"}],"x4db57e90e":[{"key":"3114","caption":"钧瓷拉坯"}],"x42d245027":[{"key":"3092","caption":"剪纸案前"}],"xa243f61ec":[{"key":"3215","caption":"羊毛编织"}],"xd141add6a":[{"key":"3174","caption":"木作工坊"}],"x7e1d1e8b9":[{"key":"3065","caption":"竹刻案头"}],"xe8b484719":[{"key":"3054","caption":"折扇制作"}],"xe33efe2cd":[{"key":"3077","caption":"修整茶器坯"}],"x5e7c75986":[{"key":"3084","caption":"手编柳筐"}],"x51025768d":[{"key":"3091","caption":"碑拓现场"}],"x5d9b75ece":[{"key":"3159","caption":"竹匾揉茶"},{"key":"3157","caption":"茶园采摘"},{"key":"3158","caption":"茶席冲泡"}],"x4f1a9174c":[{"key":"3171","caption":"黎锦织造"}],"x2d0888791":[{"key":"3173","caption":"灶前备菜"}],"x71d8a7a11":[{"key":"3189","caption":"苎麻纺织"}],"x5aee88900":[{"key":"3190","caption":"案头竹编"}],"xe568a86bc":[{"key":"3201","caption":"茶园采茶"}],"xada850fd2":[{"key":"3005","caption":"葫芦工坊"}],"xe053f1a6e":[{"key":"3017","caption":"石雕创作"}],"x8e583a2c6":[{"key":"3051","caption":"湖笔制作"}],"x3ba1233cf":[{"key":"3099","caption":"瓷坯与陶轮"}],"xf720fef27":[{"key":"3228","caption":"编藤"}],"x2acb555ef":[{"key":"3086","caption":"检视徽墨"}],"xb93320c02":[{"key":"3101","caption":"酿酒作坊"}],"xf94876814":[{"key":"3145","caption":"制砚"}],"x2d4bf8974":[{"key":"3160","caption":"制作银饰"}],"x81f8b6a83":[{"key":"3194","caption":"编结彩绳"}],"x897648a49":[{"key":"3020","caption":"铜器作坊"}],"x71789643a":[{"key":"3066","caption":"雕琢木像"}],"xd059bd990":[{"key":"3109","caption":"五谷作画"}],"xd11772384":[{"key":"3111","caption":"钧瓷作坊"}],"x717101d5a":[{"key":"3151","caption":"琢砚"}],"xed01c4b98":[{"key":"3180","caption":"瓷胎竹编"}],"x9063e16b2":[{"key":"3186","caption":"剪纸"}],"xeb6f4a829":[{"key":"3252","caption":"木作案前"}],"xa1a833e14":[{"key":"3249","caption":"掇绣与布艺"}],"x7635d1f0a":[{"key":"3254","caption":"绣架前"}]}
 const studio=Object.entries(scenes).map(([pid,items])=>({pid,id:'studio-'+pid,items,photos:items.map(i=>i.key),title:people.get(pid).name+' · 制作现场'}))
 function atWork(){
  const q=splitQuery(s.q)
  return studio.filter(w=>{
   const p=person(w),text=norm([p.name,p.province,p.city,p.county,cat(w),craft(w),...p.tags,...w.items.map(i=>i.caption),keywords(p)].join('|'))
   return (!s.p||s.p===p.province)&&(!s.c||s.c===p.city)&&(!s.d||s.d===p.county)&&(!s.cat||s.cat===cat(w))&&(s.b==='全部'||s.b===p.batch)&&acceptsQuery(p)&&q.every(t=>text.includes(norm(t)))
  })
 }
 function sceneStrip(p){
  const photos=scenes[p.id]
  if(!photos)return ''
  return `<aside class="ed-strip"><span>手艺现场 <small>制作现场 · 原表工作照</small></span><div>${photos.map((v,i)=>`<button data-scene="${p.id}" data-shot="${i}" aria-label="放大${esc(p.name)}制作现场，${esc(v.caption)}"><img src="${img(v.key,true)}" alt="" loading="lazy"><span>${esc(v.caption)} ${icon('expand')}</span></button>`).join('')}</div></aside>`
 }
 function sceneTile(w){
  const p=person(w)
  return `<article class="wk-card wk-has-img studio"><button data-scene="${p.id}" data-shot="0">
   <span class="wk-cover">${tiny(w)}</span><span class="wk-cardtext"><span class="wk-kicker">${esc(p.province)} · 制作现场</span><strong>${esc(w.items[0].caption)} ${icon('expand')}</strong></span></button>
   <button data-person="${p.id}">${esc(p.name)} <small>人物主页 ${icon('arrow')}</small></button></article>`
 }
 let workSpot=0,bookSpot=0
 const featured=['2029','2035','130','35','205'].map(i=>all.find(w=>w.photos?.includes(i))).filter(Boolean)
 const sessions=['3216','3061','3114','3215','3174'].map(i=>studio.find(w=>w.photos.includes(i))).filter(Boolean)
 function feature(isBook=false){
  const list=isBook?sessions:featured,n=isBook?bookSpot:workSpot,w=list[n],p=person(w)
  return `<div class="ed-art" aria-live="polite"><button class="ed-print" ${isBook?'data-person="'+p.id+'"':'data-work="'+w.id+'"'} aria-label="${isBook?'走近'+esc(p.name):'打开'+esc(w.title)}"><img class="focus-${w.photos[0]}" src="${img(w.photos[0])}" alt="${isBook?esc(w.title):esc(labelName(w))}" fetchpriority="high">
    <span>${isBook?esc(p.name)+' · '+esc(w.items[0].caption):esc(w.title)+'　'+esc(p.name)} ${icon('arrow')}</span></button></div>`
 }
 function front(title,deck,isBook=false){
  const list=isBook?sessions:featured,n=isBook?bookSpot:workSpot
  return `<div class="ed-front ${isBook?'ed-book':''}"><div class="ed-intro"><h1>${title}</h1>${deck}<span class="ed-brief">${isBook?P.length+' 位手艺人　·　'+new Set(P.map(p=>p.category)).size+' 个门类':grouped.size+' 位老师　·　'+all.length+' 条记录'}</span></div>${feature(isBook)}
   <div class="ed-turn"><button data-spot="-1" aria-label="上一张">${icon('previous')}</button><span><b>0${n+1}</b> / 0${list.length}</span><button data-spot="1" aria-label="下一张">${icon('next')}</button></div></div>`
 }
 function changeSpot(dir){
  const isBook=s.view==='book',length=(isBook?sessions:featured).length
  if(isBook)bookSpot=(bookSpot+dir+length)%length
  else workSpot=(workSpot+dir+length)%length
  $('.ed-art').outerHTML=feature(isBook)
  $('.ed-turn b').textContent='0'+((isBook?bookSpot:workSpot)+1)
 }
 function arrangeBook(){
  const book=$('.book')
  if(!book)return
  const head=book.querySelector('.head'),lead=head.firstElementChild
  if(s.view==='book'&&!s.tier&&!s.p&&!s.q&&!s.cat&&s.b==='全部'&&s.n===1){
   head.insertAdjacentHTML('beforebegin',front('人物名录',lead.querySelector('.stats').outerHTML,true))
   lead.remove()
   head.append(book.querySelector('.filter'))
   const jump=book.querySelector('.wk-bridge')
   if(jump)head.append(jump)
  }else{
   book.classList.add('ed-compact')
   head.insertAdjacentElement('afterend',book.querySelector('.filter'))
  }
 }
 function gridItems(items){
  const photos=items.filter(w=>w.photos),paper=items.filter(w=>!w.photos)
  return photos.map(w=>w.items?sceneTile(w):tile(w)).join('')+paper.map(tile).join('')
 }

 function dropdown(k,prompt,values){
  return `<select aria-label="${prompt}" data-w-select="${k}" class="${s[k]!==defaults[k]?'is-picked':''}">${values.map(([v,l])=>option(v,l,s[k])).join('')}</select>`
 }
 const uniq=items=>Array.from(new Set(items)).sort((a,b)=>a.localeCompare(b,'zh')).map(x=>[x,x])
 function listPage(){
  const pick=[['','全部记录'],['onsite','手艺现场'],['site','工程实景'],...(hasPics?[['photo','有实拍']]:[]),['press','原文有作品图'],['process','相关实物与现场'],['named','有作品题名'],['source','有外部出处'],['saved','已收藏']]
  const scope=s.d||s.c
  const stats=`<p>${total(all)}　·　${new Set(all.map(cat)).size} 个门类</p>`
  const entry=s.n===1&&!s.q&&!s.cat&&!s.p&&!s.pick&&s.b==='全部'
  return `${entry?front('代表作',stats):'<div class="wk-banner"><div><h1>'+({site:'工程实景',onsite:'手艺现场',photo:'站内实拍',press:'原文看图'}[s.pick]||'代表作')+'</h1>'+(s.pick==='onsite'?'<p>原表工作照 · 制作现场</p>':s.pick==='site'?'<p>老师参与的项目 · 建筑实景</p>':stats)+'</div></div>'}
   <div class="wk-tools">
    <label class="wk-search">${icon('search')}<input id="wq" type="search" maxlength="80" autocomplete="off" value="${esc(s.q)}" placeholder="搜作品名、老师、手艺或地区" aria-label="搜作品名、老师、手艺或地区"></label>
    ${dropdown('p','地区',[['','全国地区'],...uniq(all.map(w=>person(w).province))])}
    ${dropdown('cat','门类',[['','全部门类'],...uniq(all.map(cat))])}
    ${dropdown('b','名录范围',[['全部','全部名单'],...labels(P,'batch').map(x=>[x,label(x)])])}
    ${dropdown('pick','收录类型',pick)}
   </div>${scope?`<button class="wk-scope" data-w-action="reset">${esc(scope)}　×</button>`:''}
   <div class="wk-look" aria-label="看图方式">${[['photo','站内实拍'],['onsite','手艺现场'],['press','原文看图'],['site','工程实景']].map(([key,txt])=>`<button data-w-look="${key}" aria-pressed="${s.pick===key}">${txt}</button>`).join('')}</div>
   <div id="wk-results"></div>
   <button class="ed-same" data-w-action="duet">同题异艺　·　看三位老师如何演绎《清明上河图》 ${icon('arrow')}</button>
   <details class="wk-note"><summary>这些作品是怎么收录的？</summary>
   <p>从老师的项目资料、原表作品照和公开报道中整理。每条可能是一件作品、一组作品或一种工艺产品。合作、参与创作和工作室出品按资料标注。有题名的沿用出处，标有“画面描述”的名称仅供查找。手艺现场收录老师的原表工作照。工程实景只显示相关建筑的样貌，具体参与范围见作品说明。两类照片都与成品实拍分开。${hasPics?'点击作品照可看全图。':''}选「原文有作品图」可到出处看作品。工艺步骤、展厅和未确认题名的相关实物单列，不能当作该件作品的照片。</p>
   <p>作品还在补录，收录顺序不代表排名。老师可从个人主页提交作品，核对后再展示。收藏只保存在当前浏览器。</p></details>`
 }
 function results(){
  Editions.render()
  const onsite=s.pick==='onsite',rows=onsite?atWork():visible(),pages=Math.max(1,Math.ceil(rows.length/size))
  s.n=Math.max(1,Math.min(pages,Math.floor(s.n)||1))
  const slice=rows.slice((s.n-1)*size,s.n*size)
  const narrow=s.q||s.cat||s.p||s.b!=='全部'||s.pick||s.author
  const suggest=P.filter(p=>s.q.trim()&&norm(p.name)===norm(s.q)).slice(0,4)
  const empty=`<div class="wk-empty"><h2>${s.pick==='saved'&&!kept.size?'还没有收藏作品':suggest.length&&!suggest.some(p=>series(p).length)?'这位老师的作品还在补录':'没有找到符合条件的作品'}</h2>
   <p>${s.pick==='saved'&&!kept.size?'打开一件作品，点「收藏作品」，就可以在这里再次找到。':'可以换个关键词，或清除筛选。'}</p>
   ${suggest.map(p=>`<button data-person="${p.id}">去${esc(p.name)}的主页 ${icon('next')}</button>`).join('')}
   <button data-w-action="reset">浏览全部作品</button></div>`
  $('#wk-results').innerHTML=`<div class="wk-line"><span aria-live="polite">${onsite?'制作现场 · '+rows.length+' 位老师':narrow?total(rows):'作品选录'}${pages>1?`　·　第 ${s.n} / ${pages} 页`:''}</span>
   <div>${narrow?'<button data-w-action="reset">清除筛选</button>':''}${rows.length>1&&!onsite?'<button data-w-action="random">随手翻一件 ↗</button>':''}</div></div>
   ${rows.length?`<div class="wk-grid">${gridItems(slice)}</div>`:empty}
   ${pages>1?`<div class="wk-pages"><button data-w-page="${s.n-1}" ${s.n===1?'disabled':''}>${icon('previous')} 上一页</button><span>${s.n} / ${pages}</span><button data-w-page="${s.n+1}" ${s.n===pages?'disabled':''}>下一页 ${icon('next')}</button></div>`:''}`
 }
 function rights(w,at,short=false){
  const a=w.license?.[at]
  if(!a)return ''
  const rel=' target="_blank" rel="noopener noreferrer"'
  return `<div class="ed-rights">${short?'':'图 '+(at+1)+' · '+a.date+'　'}<a${rel} href="${esc(a.sourcePage)}">摄影 © ${esc(a.author)}</a>　<a${rel} href="${esc(a.licenseUrl)}">${esc(a.license)}</a>${short?'':' · Wikimedia Commons，等比缩放并转为 WebP，图片沿用原许可。'}</div>`
 }
 function pictures(w,at){
  return `<button class="wk-main-img" data-w-zoom="${at}" aria-label="放大第 ${at+1} 张作品照"><img alt="${esc(labelName(w))} · 第 ${at+1} 张" src="${img(w.photos[at])}"><span>${icon('expand')} 放大</span></button>
   ${rights(w,at)}${w.photos.length>1?`<div class="wk-thumbs">${w.photos.map((i,n)=>`<button data-w-at="${n}" aria-pressed="${n===at}" aria-label="照片 ${n+1}"><img alt="" src="${img(i,true)}"></button>`).join('')} <span>${at+1} / ${w.photos.length}</span></div>`:''}`
 }
 function detail(w){
  const p=person(w),same=series(p).filter(x=>x!==w)
  const twins=all.filter(x=>x!==w&&x.title===w.title&&w.title.startsWith('《')&&w.kind!=='参演剧目'&&!w.title.includes('题材'))
  const others=twins.length?twins:all.filter(x=>x.pid!==w.pid&&cat(x)===cat(w)).slice(0,3)
  const related=(rows,title)=>rows.length?`<section class="wk-more"><h2>${esc(title)}</h2><div class="wk-grid">${gridItems(rows)}</div></section>`:''
  const source=w.origin?w.origin:w.sheet?(w.kind==='据图拟题'?'据项目作品照描述，名称为方便检索所拟。':'项目档案 · 作品照片及相关记录。'):w.url?'根据项目资料及公开报道整理。':w.press?'图文线索见下方原文。':w.source?'资料出处　':'焕青计划 · 人物档案。'
  const byline=({'共同设计':'共同设计人','团队试制':'参与研发','工坊展品':'关联老师','合作出品':'参与老师','主导研制':'主导研制','参与修缮':'参与修缮','地方产品':'相关老师','技艺资料':'相关老师','团队作品':'关联老师','工坊出品':'关联老师','团队项目':'关联老师','参与项目':'参与项目','演奏曲目':'演奏者','体验项目':'相关老师','工作室作品':'工作室负责人','合作社出品':'关联老师','工坊展品':'关联老师','参演剧目':'参演者','参与创作':'参与创作','合作作品':'合作创作'})[w.kind]||'手艺人'
  return `<div class="wk-line wk-top"><button data-w-action="back">${icon('previous')} ${s.author?'返回作品集':'返回作品目录'}</button><button data-w-action="share">分享作品 ${icon('arrow')}</button></div>
   <article class="wk-reader ${w.photos?'wk-illustrated':''}">
    ${w.photos?`<div class="wk-photos">${pictures(w,0)}</div>`:marker(w)}
    <div class="wk-story">
     <div class="wk-kicker"><span>${esc(craft(w))}</span><small>${w.context?'参与项目 · 工程实景':esc(kind(w))}</small></div>
     <h1 tabindex="-1">${esc(w.title)}</h1>
     <button class="wk-person" data-person="${p.id}"><span><small>${byline}</small> ${esc(p.name)}<small>${esc(region(w))} · ${esc(fileLabel(p))}</small></span> <em>人物主页 ${icon('next')}</em></button>
     <p>${esc(w.note)}</p>
     <div class="wk-credit">${w.context?'工程实景 · ' : ''}${esc(source)} ${w.source?esc(w.source):''}
      ${w.press?`<a class="wk-original" href="${esc(w.press.url)}" target="_blank" rel="noopener noreferrer"><strong>${w.press.kind==='作品图'?'原文看图':'看'+esc(w.press.kind)}　↗</strong><span>${esc(w.press.label)}</span><small>${esc(w.press.publisher||new URL(w.press.url).hostname)}${w.press.kind==='作品图'?'':' · 仅作工艺参考'}</small></a>`:''}
      ${w.more?`<a href="${esc(w.more.url)}" target="_blank" rel="noopener noreferrer">${esc(w.more.title)} ↗</a>`:''}${w.url&&w.url!==w.press?.url?`<a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">查看出处 · ${esc(new URL(w.url).hostname.replace(/^www\./,''))} ↗</a>`:''}</div>
     <div class="wk-actions"><button data-w-action="save" aria-pressed="${kept.has(w.id)}">${icon('save')} ${kept.has(w.id)?'已收藏':'收藏作品'}</button><a href="${personForm(p)}">补充作品资料 ↗</a></div>
    </div>
   </article>
   ${sceneStrip(p)}
   ${related(same,p.name+'的其他作品')}${related(others,twins.length?'同题异艺 · 换一种手艺看':'再看几件'+cat(w))}`
 }
 function album(p){
  const ws=series(p)
  return `<div class="wk-line wk-top"><button data-w-action="reset">${icon('previous')} 全部作品</button><button data-w-action="share">${icon('expand')} 分享作品集</button></div>
   <div class="wk-album"><div><small>${esc(region(ws[0]))} · ${esc(fileLabel(p))}</small><h1>${esc(p.name)}<span>作品集</span></h1><p>${esc(p.intro)}</p><button data-person="${p.id}">查看人物主页 ${icon('arrow')}</button></div>
   <div class="wk-swatch" aria-hidden="true" style="--swatch:var(--fx-${texture(ws[0])})"><span>${esc((p.category||'手艺').slice(0,4))}</span></div></div>
   <div class="wk-line"><span>${esc(p.craft||p.category)}　·　${ws.length} 条记录</span><a href="${personForm(p)}">补充作品 ↗</a></div>
   <div class="wk-grid wk-album-grid">${gridItems(ws)}</div>${sceneStrip(p)}`
 }
 function share(w){
  const p=w?person(w):people.get(s.author)
  if(!p)return
  const path=new URL('works/'+(w?w.id:p.id)+'/',directoryURL).href
  const subject=w?w.title:p.name+'的作品集'
  card.setAttribute('aria-label','分享'+subject)
  card.innerHTML=`<div class="slip-sheet"><button type="button" data-dismiss aria-label="关闭分享">${icon('close')}</button>
    <div class="slip-top">寻匠中国　/　${esc(p.province)}</div><h2>${esc(subject)}</h2><p>${w?esc(p.name)+' · ':''}${esc(w?craft(w):p.craft||p.category)}</p>
    <div class="slip-code"></div><p>扫码看${w?'这件作品':'老师的作品集'}</p>
    <div class="slip-ops"><button class="wk-copy">复制链接</button><a download="${esc(subject)}-二维码.png">保存二维码</a></div><small>焕青计划·寻匠中国</small></div>`
  card.showModal()
  const copy=card.querySelector('.wk-copy'),code=card.querySelector('.slip-code'),download=card.querySelector('a')
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(path);copy.textContent='已复制链接'}catch{window.prompt('请复制链接',path)}}
  const masks={"c039-9c5fad9": 0, "x2e3b19db0": 0}
  QRCode.toDataURL(path,{width:580,maskPattern:masks[w?w.id:p.id],margin:4,color:{dark:'#061c34',light:'#ffffff'},errorCorrectionLevel:'M'},(err,data)=>{
   if(err){code.textContent='请用下方链接分享';download.remove();return}
   const pic=new Image();pic.alt=subject+'二维码';pic.src=data;code.replaceChildren(pic);download.href=data
  })
 }

 function renderPage(){
  loadKept()
  const w=get(s.work),who=people.get(s.author)
  if(!w&&who&&series(who).length){
   document.title=who.name+'的作品集｜寻匠中国';$('#app').innerHTML='<section class="wk-main">'+album(who)+'</section>';return
  }
  document.title=(w?w.title+' · '+person(w).name:'代表作')+'｜寻匠中国'
  $('#app').innerHTML=`<section class="wk-main">${w?detail(w):listPage()}</section>`
  if(!w){
   if(s.work)tell('未找到这条作品，已回到作品目录')
   results()
  }else $('.wk-story h1')?.focus({preventScroll:true})
 }

 const reset=patch=>go({...defaults,view:'works',...patch},false,true)
 function openWork(id){
  if(!get(id))return
  if(s.view==='works')go({work:id,person:'',about:'',n:s.n},false,true)
  else reset({work:id})
 }
 function profile(p){
  const at=dialog.querySelector('.mp-actions,.bio .bar')
  if(!at)return
  const ws=series(p),ref=references[p.id]
  at.insertAdjacentHTML('beforebegin',`<section class="wk-profile" aria-label="代表作">
   <div><b>代表作</b>${ws.length?`<button data-w-author="${p.id}">作品集 · ${ws.length} 条 ${icon('next')}</button>`:`<a href="${personForm(p)}">补充代表作 ↗</a>`}</div>
   ${ws.length?ws.slice(0,3).map(w=>`<button data-work="${w.id}">${w.license?'':tiny(w)}<span>${esc(w.title)}</span> <small>${w.context?'工程实景':esc(kind(w))}</small>${icon('next')}</button>`).join(''):
    `<p>作品待补录。<button data-w-cat="${esc(p.category)}">看看其他老师的${esc(p.category)} ${icon('arrow')}</button></p>`}
   ${ref?`<p class="wk-ref">${esc(ref.kind)} · ${esc(ref.title)}<br>${esc(ref.note)} ${ref.url?`<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.source)} ↗</a>`:esc(ref.source)}</p>`:''}
  </section>${sceneStrip(p)}`)
 }
 function decorate(){
  if(s.view==='saved'||s.view==='book'){
   const note=$('.booknote')
   if(note){
    loadKept()
    const save=s.view==='saved'
    const n=save?kept.size:visible().length
    if(!s.tier&&(n||save))note.insertAdjacentHTML('beforebegin',`<button class="wk-bridge" data-w-action="${save?'kept':'matches'}">${icon('images')} ${save?'收藏的作品':s.q||s.cat||s.p?'查看相关作品':'浏览代表作'} · ${n} ${icon('arrow')}</button>`)
   }
  }
  if(s.view==='map'&&s.p&&visible().length){
   $('.panel .jump')?.insertAdjacentHTML('beforebegin',`<button class="wk-bridge" data-w-action="matches">${icon('images')} 看当地作品 · ${visible().length} ${icon('arrow')}</button>`)
  }
 }
 function zoom(w,n){
  const viewer=document.createElement('dialog')
  viewer.id='wk-zoom';viewer.setAttribute('aria-label',w.title+'大图')
  viewer.innerHTML=`<div><span>${w.context?'工程实景 · ':''}${esc(w.title)}　${w.items?esc(w.items[n].caption):''}　${n+1} / ${w.photos.length}</span><button aria-label="关闭大图">${icon('close')}</button></div><button class="wk-zoom-pic" aria-label="切换放大倍数"><img alt="${esc(w.title)}" src="${img(w.photos[n])}"></button>`
  if(w.items&&w.photos.length>1){
   const bar=document.createElement('nav')
   bar.className='ed-zoom-nav'
   bar.innerHTML=w.items.map((item,i)=>`<button aria-pressed="${i===n}" data-index="${i}">${esc(item.caption)}</button>`).join('')
   bar.onclick=e=>{
    if(!e.target.matches('button'))return
    const i=+e.target.dataset.index
    for(const b of bar.children)b.setAttribute('aria-pressed',b===e.target)
    viewer.querySelector('span').textContent=w.title+'　'+w.items[i].caption+'　'+(i+1)+' / '+w.photos.length
    viewer.querySelector('.wk-zoom-pic').classList.remove('magnify')
    viewer.querySelector('img').src=img(w.photos[i])
   }
   viewer.append(bar)
  }
  document.body.append(viewer)
  viewer.querySelector('button').onclick=()=>viewer.close()
  viewer.querySelector('.wk-zoom-pic').onclick=e=>{
   const pane=e.currentTarget,box=pane.getBoundingClientRect()
   if(pane.classList.toggle('magnify')){
    pane.scrollLeft=2.5*(e.clientX-box.x)-box.width/2
    pane.scrollTop=2.5*(e.clientY-box.y)-box.height/2
   }
  }
  viewer.onclose=()=>viewer.remove()
  if(w.license)viewer.insertAdjacentHTML('beforeend',rights(w,n,true))
  viewer.showModal()
 }
 function click(e){
  const b=e.target.closest('button')
  if(!b)return false
  const d=b.dataset,a=d.wAction,w=get(s.work)
  if(d.spot&&s.view!=="lens")changeSpot(+d.spot)
  else if(d.scene){
   const gallery=studio.find(w=>w.pid===d.scene)
   if(gallery)zoom(gallery,+d.shot)
  }
  else if(a==='duet')reset({q:'清明上河图'})
  else if(d.wLook)go({pick:s.pick===d.wLook?'':d.wLook,n:1,work:''})
  else if(d.work)openWork(d.work)
  else if(d.wAuthor)reset({author:d.wAuthor})
  else if(d.wCat)reset({cat:d.wCat})
  else if(d.wPage){go({n:Number(d.wPage)});$('.wk-tools').scrollIntoView({block:'start'})}
  else if(d.wAt!==undefined&&w){$('.wk-photos').innerHTML=pictures(w,+d.wAt);$('.wk-thumbs [aria-pressed=true]').focus({preventScroll:true})}
  else if(d.wZoom!==undefined&&w)zoom(w,+d.wZoom)
  else if(a==='back')history.state?.fromResults26?history.back():go({work:'',n:s.n},false,true)
  else if(a==='reset')reset({})
  else if(a==='kept')reset({pick:'saved'})
  else if(a==='matches')reset({p:s.p,b:s.b,cat:s.cat,c:s.c,d:s.d,q:s.q})
  else if(a==='random'){const rows=visible();if(rows.length)openWork(rows[Math.floor(Math.random()*rows.length)].id)}
  else if(a==='share')share(w)
  else if(a==='save'&&w){
   if(kept.has(w.id))kept.delete(w.id);else kept.add(w.id)
   try{localStorage.setItem(savedKey,JSON.stringify([...kept]));tell(kept.has(w.id)?'已存到「我的收藏」':'已取消收藏')}catch{tell('浏览器未允许保存，仅本次浏览有效')}
   b.setAttribute('aria-pressed',String(kept.has(w.id)))
   b.innerHTML=icon('save')+(kept.has(w.id)?' 已收藏':' 收藏作品')
  }else return false
  return true
 }
 function search(e){
  if(e.target.id!=='wq'||e.isComposing||s.q===e.target.value)return
  s.q=e.target.value;s.n=1;s.work=''
  results();history.replaceState({},'',url())
 }
 document.addEventListener('input',search)
 document.addEventListener('compositionend',search)
 document.addEventListener('change',e=>{
  const k=e.target.dataset.wSelect
  if(!k)return
  go({[k]:e.target.value,n:1,work:'',...(k==='p'?{c:'',d:''}:{})})
  document.querySelector('[data-w-select="'+k+'"]')?.focus({preventScroll:true})
 })
 function preview26(p){
  const w=series(p).find(o=>o.photos?.length&&!o.license&&!o.context&&!o.items)
  return w?{url:img(w.photos[0]),name:labelName(w),id:w.id,kind:kind(w)}:null
 }
 return {keywords,titles:p=>series(p).map(w=>w.title),render:renderPage,profile,click,decorate,arrangeBook,preview26}
})()

P.forEach(p=>p.index=simplify(searchable(p)))

const searchNow27=first27?.finish();first27=null
if(!early29){parse();render()}
else if(queued29){const run=queued29;queued29=null;run()}
if((searchNow27||new URLSearchParams(location.hash.slice(1)).get('focus')==='search')&&s.view==='book'&&$('#q'))$('#q').focus({preventScroll:true})
let resize
window.addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{if(model)layout()},80)})
if(s.chapter&&!s.person&&!s.about)Guide.align()
