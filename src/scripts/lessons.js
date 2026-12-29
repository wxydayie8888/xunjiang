'use strict'
// Keep existing map/history, saved items, and room for a full-size individual edition.
const MasterPage=(()=>{
 const cards=window.MASTERS, index=new Map(cards.map(m=>[m.id,m]))
 const leaf=!!window.MASTER_LEAF
 const baseTitle=document.title
 let current,person,workIndex=0,feedbackTimer
 const root=()=>document.getElementById('detail')
 const two=n=>String(n).padStart(2,'0')
 const workAlt=w=>esc(w.alt)
 const keyLine=m=>[m.name,m.craft,m.place].join(' · ')
 const returnLabel=()=>s.view==='lens'?'返回小课':s.view==='guide'?'返回工匠介绍':s.view==='plan'?'返回焕青计划':s.view==='book'?'返回名录':s.view==='saved'?'返回收藏':'返回地图'
 function reset(){
  const d=root()
  if(!d.classList.contains('master-open'))return
  clearTimeout(feedbackTimer)
  d.classList.remove('master-open')
  d.setAttribute('aria-label','图鉴详情')
  document.title=baseTitle
  current=null;person=null
 }
 function open(p){
  const d=root(),m=index.get(p.id)
  current=m;person=p;workIndex=0
  d.classList.add('master-open')
  d.setAttribute('aria-label',p.name+'的个人主页')
  document.title=p.name+' · '+m.craft+'｜寻匠中国'
  const material=pictures[m.weave]||'weave/'+m.weave+'.jpg'
  const knot=pictures.knot||'weave/knot.png'
  const mark=leaf?window.MASTER_LEAF:$('.brand img').src
  const saved=fav.includes(p.id)
  const tabBar=cards.map(c=>'<button data-person="'+c.id+'" '+(c===m?'aria-current="page"':'')+'>'+esc(c.name)+'</button>').join('')
  const position=cards.indexOf(m),next=cards[(position+1)%cards.length]
  const intro='<div class="mp-intro"><div class="mp-area">'+esc(m.place)+'<i></i>'+esc(p.label)+'</div><div class="mp-sign"><h1 tabindex="-1">'+esc(m.name)+'</h1><span class="mp-seal" aria-hidden="true">'+esc(m.seal)+'</span></div><div class="mp-craft">'+esc(m.craft)+'</div></div>'
  d.innerHTML=`
   <div class="mp-bar">
    ${leaf?`<div class="mp-brand"><img src="${esc(mark)}" alt="焕青计划·寻匠中国" width="2096" height="416"></div>
    <div class="mp-tabs"><button data-master="top">个人简介</button><button data-master="gallery">作品与现场</button><button data-master="life">手艺人生</button></div>
    <span class="mp-return">焕青计划</span>`:`
    <button class="mp-brand" data-act="home" aria-label="焕青计划·寻匠中国，回到全国地图"><img src="${esc(mark)}" alt="焕青计划·寻匠中国" width="2096" height="416"></button>
    <div class="mp-tabs" role="group" aria-label="切换名师主页">${tabBar}</div>
    <button class="mp-return" data-act="close">${icon('previous')}${returnLabel()}</button>`}
   </div>
   <div class="mp-layout">
    <aside class="mp-side">
     <div class="mp-cloth"><img alt="" src="${esc(material)}"></div>
     <div class="mp-canvas">
      <button class="mp-portrait print-large" data-master="portrait" aria-label="放大${m.name}的水彩肖像"><img src="${esc(p.art)}" alt="${m.name}的 AI 水彩肖像"><span>${icon('expand')}</span></button>
      <small>AI 水彩 · 待本人确认</small>
     </div>
     
    </aside>
    ${intro}
    <div class="mp-text">
     <p class="mp-lead">${esc(m.intro)}</p>
     <div class="mp-actions">
      <button data-act="share" class="mp-copy share-main">复制链接</button><button class="mp-copy copy-intro" data-master="copy">${icon('book')}复制简介</button>
      ${leaf?`<button data-master="gallery">${icon('images')}看作品</button><button data-master="life">${icon('tagname')}读故事</button>`:`<button data-act="save" aria-pressed="${saved}">${icon('save')}${saved?'取消收藏':'收藏老师'}</button>
      <button data-act="locate">${icon('pin')}地图查看</button>`}
     </div>
     <div class="mp-rule"><img src="${esc(knot)}" alt=""></div>
     <section class="mp-show" aria-label="作品与现场">
      <div class="mp-workbar"><div class="mp-workname" aria-live="polite"></div>
       <div class="mp-turn"><button data-master="prev" aria-label="上一篇">${icon('previous')}</button><span class="mp-count"></span><button data-master="next" aria-label="下一篇">${icon('next')}</button></div>
      </div>
      <div class="mp-frame"></div>
      <div class="mp-picks">${m.works.map((w,i)=>`<button data-master="select" data-i="${i}"><span>${esc(w.title)}</span></button>`).join('')}</div>
      <div class="mp-caption"></div>
     </section>
     <section class="mp-story"><div class="mp-small">手艺人生</div><h2>${esc(m.storyTitle)}</h2>
       ${m.story.split('\n\n').map(t=>'<p>'+esc(t)+'</p>').join('')}
       <p class="mp-achievement">${esc(m.fact)}</p>
       ${p.strip?'<button data-master="comic" class="mp-comic">'+icon('images')+' 三格看手艺 '+icon('next')+'</button>':''}
     </section>
     <details class="mp-sources"><summary>档案资料与来源${icon('down')}</summary>
      <p>${esc(m.credit)}</p><p>人物名录 · ${esc(p.source)}。所列地区为名录线索。</p>
      <p>肖像由 AI 绘制，待本人确认。${esc(p.paint.note)}</p>
      <p>作品导读由焕青计划整理，点击下方链接可阅读原报道。</p>
      ${m.links.map(([t,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>').join('')}
     </details>
     ${leaf?`<button class="mp-gotop" data-master="top">回到页首</button>`:`<button class="mp-next" data-person="${next.id}"><img alt="" src="${esc(P.find(a=>a.id===next.id).avatar)}"><span>下一位名师<strong>${esc(next.name)}　${esc(next.craft)}</strong></span>${icon('arrow')}</button>`}
     
    </div>
   </div>
   <div class="mp-feedback" role="status"></div>
   <dialog class="mp-view" aria-label="图片大图"></dialog>`
  work(0)
  if(!d.open)d.showModal()
  d.scrollTop=0
  d.querySelector('h1').focus({preventScroll:true})
 }
 function work(n){
  const d=root(),works=current.works
  workIndex=(n+works.length)%works.length
  const w=works[workIndex]
  d.querySelector('.mp-workname').innerHTML='<h2>'+esc(w.title)+'</h2><span>'+esc(w.kind)+'</span>'
  d.querySelector('.mp-count').textContent=two(workIndex+1)+' / '+two(works.length)
  d.querySelector('.mp-frame').textContent='作品赏读'
  d.querySelectorAll('.mp-picks button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===workIndex)))
  d.querySelector('.mp-caption').innerHTML='<h3>'+esc(w.question)+'</h3><p>'+esc(w.detail)+'</p>'
 }
 function image(mode){
  const v=root().querySelector('.mp-view')
  const w=current.works[workIndex]
  const [src,alt,title,note]=mode==='portrait'?[person.art,person.name+'的 AI 水彩肖像',person.name+' · '+current.craft,'AI 水彩肖像，待本人确认。'+person.paint.note]:mode==='comic'?[person.strip,current.craft+'三格漫画',person.name+' · 三格看手艺','AI 漫画样稿，工序与纹样待核。']:[w.src,w.alt,w.title,w.by||w.kind]
  v.innerHTML=`<button data-master="exit" class="mp-exit" aria-label="关闭大图">${icon('close')}</button><img src="${esc(src)}" alt="${esc(alt)}"><strong>${esc(title)}</strong><span>${esc(note)}</span>`
  if(!leaf&&mode==='portrait'){
   const list=filter(), deck=painted.filter(x=>list.includes(x)), i=deck.indexOf(person)
   if(i>=0&&deck.length>1){
    const b=(step,label)=>'<button data-person="'+deck[(i+step+deck.length)%deck.length].id+'">'+label+'</button>'
    v.insertAdjacentHTML('beforeend','<div class="mp-original">'+b(-1,'上一位')+'<span>水彩肖像　'+(i+1)+' / '+deck.length+'</span>'+b(1,'下一位')+'</div>')
   }
  }
  v.onclick=e=>{if(e.target===v)v.close()}
  v.showModal()
 }
 function message(text){
  const el=root().querySelector('.mp-feedback')
  if(!el)return
  clearTimeout(feedbackTimer);el.textContent=text
  feedbackTimer=setTimeout(()=>el.textContent='',2250)
 }
 async function copy(){
  const m=current,txt=keyLine(m)+'\n'+m.intro+'\n'+publicLink(person)
  try{await navigator.clipboard.writeText(txt)}
  catch{
   if(current!==m)return
   const area=document.createElement('textarea')
   area.value=txt;area.readOnly=true;area.className='mp-fallback'
   root().appendChild(area);area.select()
   let ok=false
   try{ok=document.execCommand('copy')}catch{}
   area.remove()
   root().querySelector('.copy-intro').focus({preventScroll:true})
   if(!ok){
    const range=document.createRange()
    range.selectNodeContents(root().querySelector('.mp-lead'))
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)
    message('已选中简介，请手动复制');return
   }
  }
  if(current===m)message('已复制'+m.name+'的简介')
 }
 function handle(el){
  const a=el.dataset.master
  if(!a||!current)return false
  if(a==='exit')root().querySelector('.mp-view').close()
  if(['portrait','work','comic'].includes(a))image(a)
  if(a==='select')work(Number(el.dataset.i))
  if(a==='prev'||a==='next')work(workIndex+(a==='next'?1:-1))
  if(a==='copy')copy()
  if(a==='top')root().scrollTop=0
  if(a==='gallery'||a==='life'){
   const target=root().querySelector(a==='gallery'?'.mp-show':'.mp-story')
   root().scrollTop+=target.getBoundingClientRect().top-root().querySelector('.mp-bar').getBoundingClientRect().bottom-15
  }
  return true
 }
 document.addEventListener('keydown',ev=>{
  if(document.querySelector("#share-slip[open]")||!current||!root().open||ev.altKey||ev.ctrlKey||ev.metaKey||!['ArrowLeft','ArrowRight'].includes(ev.key))return
  ev.preventDefault()
  if(!root().querySelector('.mp-view').open)work(workIndex+(ev.key==='ArrowRight'?1:-1))
 })
 return {has:id=>index.has(id),open,reset,handle,keywords:id=>{
  const m=index.get(id)
  return m?[m.craft,m.place,...m.works.map(w=>w.title)].join('|'):''
 }}
})()
