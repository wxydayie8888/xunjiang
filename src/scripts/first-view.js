
let first27=(()=>{
 const box=document.querySelector('#opening27'),tip=box.querySelector('.label27'),canvas=box.querySelector('canvas')
 const hd=document.querySelector('header'),retry=box.querySelector('a')
 const links=Array.from(hd.querySelectorAll('#nav [data-view]'))
 let search=false,region='',refresh=null
 const timer=setTimeout(()=>{retry.hidden=false},14000)
 retry.onclick=e=>{e.preventDefault();location.reload()}
 function show(){
  const params=new URLSearchParams(location.hash.slice(1)),v=params.get('view')||'map'
  const target=links.find(el=>el.dataset.view===v)
  for(const el of links)if(el===target)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')
  let name=v==='lens'?'手艺小课':target?.textContent||'图鉴'
  if(region)tip.textContent='已选'+region+'，正在展开当地地图…'
  else if(v==='map'&&canvas.dataset.open)tip.textContent='点地图选地区，正在载入名录…'
  else tip.textContent='正在打开'+(search?'搜索':name)+'…'
 }
 function choose(hash){
  history.replaceState(null,'',hash)
  show()
 }
 function route(e){
  const b=e.target.closest('button')
  if(!b)return
  search=b.dataset.act==='search'
  region=''
  choose('#view='+(b.dataset.view||(search?'book':'map')))
 }
 hd.addEventListener('click',route)
 show()
 function preview(){
  if(!box.isConnected||typeof Thread==='undefined')return
  const geo=Thread.unpack(window.MAPS,'全国'),counts={"广西":22,"天津":9,"江苏":14,"福建":14,"贵州":26,"甘肃":27,"河北":14,"山西":18,"内蒙古":11,"吉林":14,"黑龙江":15,"浙江":25,"安徽":24,"江西":13,"山东":18,"河南":15,"湖北":11,"湖南":6,"广东":18,"海南":13,"重庆":18,"四川":27,"云南":16,"西藏":14,"陕西":18,"青海":20,"宁夏":13,"新疆":14,"辽宁":4,"北京":1}
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  canvas.width=1200;canvas.height=936;ctx.scale(1.2,1.2)
  const small=innerWidth<=840
  refresh=()=>{
   ctx.clearRect(0,0,1000,780)
   Thread.drawBase(ctx,geo,{},counts,small);Thread.paint(ctx,geo,{},counts,region,small)
  }
  canvas.onclick=e=>{
   const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/1000,r.height/780)
   const x=(e.clientX-r.left-r.width/2)/scale+500,y=(e.clientY-r.top-r.height/2)/scale+390
   const a=Thread.locate(geo,x,y,(small?8:3)/scale,counts)
   if(!a||!counts[a.name])return
   region=a.name;search=false
   choose('#view=map&p='+encodeURIComponent(region))
   refresh()
  }
  refresh();canvas.dataset.open='true';show()
 }
 return {preview,finish(){
  hd.removeEventListener('click',route);clearTimeout(timer);box.remove();refresh=null;canvas.onclick=null
  return search
 }}
})()
