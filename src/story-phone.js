// Open the unchanged, full-resolution JPEG in an uncluttered accessible view.
;(()=>{
 const panel=document.querySelector('#card')
 const print=panel.querySelector('.print img')
 const raw=panel.querySelector('a[download]')
 const plain=panel.querySelector('.plain-card')
 if(!raw||!print||!plain||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return
 const dialog=document.createElement('dialog')
 dialog.id='card-image29'
 dialog.setAttribute('aria-labelledby','image-title29')
 const hand=document.createElement('button')
 hand.className='pocket-zoom29'
 hand.type='button'
 hand.setAttribute('aria-haspopup','dialog')
 hand.textContent='全屏看名片 · 长按保存'
 plain.before(hand)
 dialog.innerHTML='<div class="image-head29"><strong id="image-title29"></strong><button type="button" autofocus>关闭 ×</button></div><div class="image-main29"><p role="status" class="image-note29">正在打开名片…</p></div><div class="image-foot29"><span>长按图片保存或分享</span><a>单独打开原图 ↗</a></div>'
 document.body.append(dialog)
 dialog.querySelector('strong').textContent=document.querySelector('h1').textContent+' · 手艺名片'
 dialog.querySelector('a').href=raw.href
 const frame=dialog.querySelector('.image-main29')
 const status=dialog.querySelector('[role=status]')
 const picture=new Image()
 picture.alt=print.alt
 picture.hidden=true
 frame.append(picture)
 picture.onload=()=>{picture.hidden=false;status.hidden=true}
 picture.onerror=()=>{picture.hidden=true;status.hidden=false;status.textContent='图片暂时没打开，请检查网络，或点下方的原图链接。'}
 let target,top
 function open(){
  target=document.activeElement
  top=scrollY
  if(!picture.naturalWidth){status.hidden=false;status.textContent='正在打开名片…';picture.src=raw.href}
  if(!dialog.open)dialog.showModal()
 }
 hand.onclick=open
 let held=false,t0=0
 print.addEventListener('pointerdown',()=>{held=false;t0=Date.now()},{passive:true})
 print.addEventListener('contextmenu',()=>{held=true})
 print.addEventListener('click',()=>{if(matchMedia('(max-width:790px), (max-width:960px) and (pointer:coarse)').matches&&!held&&Date.now()-t0<480)open()})
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===frame)dialog.close()})
 dialog.addEventListener('close',()=>{
  if(target&&target!==document.body)target.focus({preventScroll:true})
  if(Math.abs(scrollY-top)>3)window.scrollTo({top,behavior:'instant'})
 })
 const route=document.createElement('div')
 route.className='pocket-route29'
 const join=document.querySelector('footer a[href*="gongjiang/"]')
 if(join){
  for(const [title,hash] of [['我也做一张名片',''],['查进度 · 领名片','#pickup']]){
   const a=document.createElement('a')
   a.href=join.href+hash;a.textContent=title
   route.append(a)
  }
  panel.querySelector('.share-tools').append(route)
 }
 document.documentElement.classList.add('enhanced-card29')
})()
