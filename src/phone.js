// Mobile layout uses the actual catalogue state and original form link.
// In-memory tab positions belong only to this page, and hold no form entries.
const phoneReader=(()=>{
 const widths=matchMedia('(max-width:840px)')
 const dock=document.createElement('nav')
 dock.id='pocket-nav'
 dock.setAttribute('aria-label','手机主导航')
 const pages=[['map','map','地图'],['book','book','找老师'],['works','tagname','代表作'],['saved','save','收藏']]
 dock.innerHTML=pages.map(([key,svg,label])=>'<button type="button" data-tab="'+key+'">'+icon(svg)+'<span>'+label+'</span></button>').join('')+
  '<a class="pocket-card" href="'+esc(document.querySelector('header .join24').getAttribute('href'))+'" aria-label="做名片、查进度或领名片"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2"/><circle cx="8.2" cy="10" r="2"/><path d="M5.3 15.5q2.9-4 5.8 0M14.5 9.7h4M14.5 14h3"/></svg><span>做名片</span></a>'
 document.body.append(dock)
 const memory=new Map()
 const input=()=>document.querySelector('#q,#wq')
 const browse=()=>['book','works','saved'].includes(s.view)&&!s.work&&!s.author
 function record(){
  if(!widths.matches||s.person||s.about||!browse())return
  memory.set(s.view,{params:{...s},y:scrollY})
 }
 function returnTo(y){
  const href=location.href
  requestAnimationFrame(()=>{if(location.href===href)window.scrollTo(0,y)})
 }
 dock.addEventListener('click',event=>{
  const btn=event.target.closest('button[data-tab]')
  if(!btn||first27)return
  const key=btn.dataset.tab
  if(s.view===key&&browse()){
   if(scrollY>50){window.scrollTo(0,0);return}
   if(key!=='saved'&&input())input().focus({preventScroll:true})
   return
  }
  record()
  Guide.pause()
  const prev=memory.get(key)
  if(prev&&s.view!==key&&key!=='saved'){
   go({...prev.params},false,true);returnTo(prev.y)
  }else go({...defaults,view:key},false,true)
 })
 function updateSearch(){
  const field=input(),tab=field?.closest('.book,.wk-main')
  if(!field||!tab)return
  const typing=!!field.value.trim()
  const reset=tab.querySelector('[data-erase]')
  if(reset)reset.hidden=!field.value
  tab.classList.toggle('pocket-query',typing)
  const help=tab.querySelector('.empty')
  if(s.view==='book'&&help&&!help.querySelector('.pocket-choices')&&!s.tier&&!s.cat&&!s.p&&s.b==='全部'&&typing&&widths.matches){
   const list=document.createElement('div')
   list.className='pocket-choices'
   list.setAttribute('aria-label','试试这些搜索词')
   for(const hint of ['河池竹编','长春钩针','景德镇陶瓷']){
    const chip=document.createElement('button')
    chip.type='button'
    chip.textContent=hint
    chip.addEventListener('click',()=>{field.value=hint;field.dispatchEvent(new Event('input',{bubbles:true}));field.blur()})
    list.append(chip)
   }
   help.append(list)
  }
  const status=tab.querySelector('.pocket-results')
  if(status){
   const parts=queryGuide(s.q).caption
   let n=''
   if(s.view!=='works')n=filter().length+' 位'+(s.view==='saved'?'已收藏':'老师')
   const line=[parts?'按「'+parts+'」查找':'',n].filter(Boolean)
   status.hidden=!typing||!line.length
   status.textContent=line.join('　·　')
  }
 }
 function reveal(field){
  if(!widths.matches)return
  const tab=field.closest('.book,.wk-main')
  const head=field.closest('.head,.wk-tools')
  if(!tab||!head)return
  tab.classList.add('pocket-active')
  // Return to the start of this list, even when the input was pinned mid-scroll.
  const top=tab.getBoundingClientRect().top+scrollY
  const offset=parseFloat(getComputedStyle(head).top)||0
  window.scrollTo(0,Math.max(0,top-offset))
 }
 let startHeight=0
 function syncKeyboard(){
  const selected=document.activeElement===input()
  const v=window.visualViewport
  const shrink=Math.max(innerHeight,startHeight)-(v?v.height:innerHeight)
  document.body.classList.toggle('pocket-typing',!!(selected&&widths.matches&&shrink>105&&(!v||v.scale<1.08)))
 }
 window.visualViewport?.addEventListener('resize',syncKeyboard,{passive:true})
 window.addEventListener('resize',syncKeyboard,{passive:true})
 window.addEventListener('orientationchange',()=>{startHeight=0;syncKeyboard()})
 function searchBox(){
  const field=input(),box=field?.closest('.find26')
  if(!field||!box)return
  const head=box.closest('.head,.wk-tools')
  const clear=document.createElement('button')
  clear.type='button';clear.dataset.erase='';clear.setAttribute('aria-label','清空搜索词')
  clear.innerHTML=icon('close')
  box.querySelector('label').after(clear)
  clear.addEventListener('pointerdown',e=>e.preventDefault())
  clear.onclick=()=>{
   field.value=''
   field.dispatchEvent(new Event('input',{bubbles:true}))
   field.focus({preventScroll:true})
   reveal(field)
  }
  const compact=field.closest('.book.ed-compact')
  if(compact){
   const title=document.createElement('div')
   title.className='pocket-title'
   title.textContent=s.view==='saved'?'我的收藏':'人物名录'
   const badge=document.createElement('small')
   badge.textContent=filter().length+' 位老师'
   title.append(badge)
   head.before(title)
  }
  const text=document.createElement('div')
  text.className='pocket-results';text.setAttribute('role','status')
  head.after(text)
  field.addEventListener('focus',()=>{if(widths.matches){
   startHeight=innerHeight
   syncKeyboard()
   reveal(field)
  }})
  field.addEventListener('blur',()=>{
   document.body.classList.remove('pocket-typing')
   // Keep the hits still when tapping a row or the filter button.
  })
  field.addEventListener('keydown',ev=>{
   if(ev.key==='Enter'&&!ev.isComposing&&ev.keyCode!==229&&widths.matches)requestAnimationFrame(()=>{if(field.isConnected)reveal(field)})
  })
  updateSearch()
 }
 function setup(){
  document.documentElement.classList.add('pocket-ready')
  document.body.classList.remove('pocket-typing')
  document.body.dataset.pocket=s.view
  const active=s.view==='works'&&s.pick==='saved'?'saved':s.view
  for(const el of dock.querySelectorAll('[data-tab]')){
   if(el.dataset.tab===active)el.setAttribute('aria-current','page')
   else el.removeAttribute('aria-current')
  }
  const bar=$('.nation .metrics')
  if(bar&&!bar.querySelector('.pocket-lookup')){
   bar.insertAdjacentHTML('beforeend','<button class="pocket-lookup" data-act="search" aria-label="搜索老师、手艺或地区">'+icon('search')+' 搜索</button>')
  }
  const guide=$('#nav [data-view="guide"] span')
  if(guide){guide.innerHTML='<i class="pocket-wide">认识乡村工匠</i><i class="pocket-narrow">认识工匠</i>'}
  searchBox()
  const rail=$('.wk-main>a.xj-live')
  if(rail&&widths.matches)document.querySelector('#wk-results')?.after(rail)
 }
 function sync(e){
  if(e.isComposing||!e.target.matches?.('#q,#wq'))return
  updateSearch()
  if(widths.matches&&document.activeElement===e.target)reveal(e.target)
 }
 // Listen after both input handlers, including the Chinese IME commit.
 window.addEventListener('input',sync)
 window.addEventListener('compositionend',sync)
 widths.addEventListener('change',()=>{if(!widths.matches)document.body.classList.remove('pocket-typing')})
 return {setup,record,reveal}
})()
