/* Shared geographic renderer. No network or coordinates of individual studios. */
;(function(scope){
'use strict'
const textures=['ikat','chevron','bloom','reed','ember']
const fix={'甘肃':[483,355],'内蒙古':[648,239],'河北':[693,349],'四川':[487,501],'江西':[728,561],'广东':[695,640],'江苏':[783,446],'天津':[726,315],'广西':[606,645],'重庆':[596,508]}
const design={'新疆':0,'青海':2,'四川':3,'西藏':3,'内蒙古':3,'黑龙江':1,'吉林':0,'云南':2,'贵州':1,'湖北':0,'陕西':1,'河南':2,'甘肃':1,'湖南':3,'浙江':2}
function decode(str,q){
 let pts=[],n=0,shift=0,x=0,y=0,odd=false
 for(let i=0;i<str.length;i++){
  const a=str.charCodeAt(i)-63;n|=(a&31)<<shift
  if(a>=32){shift+=5;continue}
  const step=(n>>>1)^-(n&1)
  if(!odd)x+=step
  else {y+=step;pts.push([x/q,y/q])}
  odd=!odd;shift=n=0
 }
 return pts
}
function inside(r,x,y){
 let hit=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const a=r[i],b=r[j]
  if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit
 }
 return hit
}
function contains(a,x,y){
 if(x<a.l||x>a.r||y<a.t||y>a.b)return false
 let hit=false
 for(const ring of a.rings)if(inside(ring,x,y))hit=!hit
 return hit
}
function unpack(db,key){
 const [q,raw,areas]=db[key],cn=key==='全国'
 const arcs=raw.map(s=>decode(s,q))
 const list=areas.map(([name,x,y,rs,extra],i)=>{
  let l=1000,r=0,t=780,b=0
  const rings=rs.map(ids=>{
   const pts=[]
   for(const id of ids){
    const arc=id<0?arcs[~id].slice().reverse():arcs[id]
    for(const pt of arc){
     l=Math.min(l,pt[0]);r=Math.max(r,pt[0]);t=Math.min(t,pt[1]);b=Math.max(b,pt[1])
     pts.push(pt)
    }
   }
   return pts
  })
  if(cn&&fix[name])[x,y]=fix[name]
  const a={name,x,y,l,t,r,b,rings,extra:extra.map(s=>decode(s,q)),style:cn&&design[name]!==undefined?design[name]:i%4}
  if(name&&rings.length&&!contains(a,x,y)){
   let dist=Infinity
   for(let iy=1;iy<25;iy++)for(let ix=1;ix<25;ix++){
    const ax=l+(r-l)*ix/25,ay=t+(b-t)*iy/25
    const d=(ax-x)**2+(ay-y)**2
    if(d<dist&&contains(a,ax,ay)){dist=d;a.x=ax;a.y=ay}
   }
  }
  return a
 })
 return {cn,key,list,arcs}
}
function locate(map,x,y,radius=0,counts={}){
 let best=null,dist=radius
 for(const a of map.list){
  if(!a.name)continue
  if(contains(a,x,y)&&counts[a.name])return a
  let d=Math.hypot(x-a.x,y-a.y)
  if(d<dist&&counts[a.name]){best=a;dist=d}
 }
 return best||map.list.find(a=>a.name&&contains(a,x,y))||null
}
function path(c,rings,close){
 c.beginPath()
 for(const r of rings){
  if(r.length<2)continue
  c.moveTo(r[0][0],r[0][1])
  for(let i=1;i<r.length;i++)c.lineTo(r[i][0],r[i][1])
  if(close)c.closePath()
 }
}
function stroke(c,color,width,pattern){
 if(c.setLineDash)c.setLineDash(pattern||[])
 c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
// Successive passes create a dark contact edge, a lustrous ply and the thread's short ridges.
function stitch(c,w,orange){
 c.lineJoin='round';c.lineCap='round'
 stroke(c,orange?'#6c2005':'#001328',w*1.62)
 stroke(c,orange?'#d74909':'#d3b995',w*1.13)
 stroke(c,orange?'#fd7c0a':'#fff5d8',w*.72)
 stroke(c,orange?'#ffcd65':'#fffef4',w*.78,[.20*w,1.08*w])
 stroke(c,orange?'#992601':'#b99a72',w*.30,[.13*w,1.17*w])
 if(c.setLineDash)c.setLineDash([])
}
function fillPatch(c,a,image,size,angle){
 const w=a.r-a.l,h=a.b-a.t
 if(!image||w<=0||h<=0)return
 c.save()
 c.clip('evenodd')
 c.translate((a.l+a.r)/2,(a.t+a.b)/2)
 if(angle)c.rotate(angle)
 const bound=angle?Math.hypot(w,h):Math.max(w,h)
 const span=Math.max(size,bound+3)
 c.drawImage(image,-span/2,-span/2,span,span)
 c.restore()
}
function drawBase(c,map,imgs,counts,small){
 const national=map.cn
 c.save()
 map.list.forEach((a,i)=>{
  if(!a.rings.length)return
  path(c,a.rings,true)
  c.fillStyle='#133762';c.fill('evenodd')
  let k=a.style
  const size=national?[434,268,175,283][k]:[510,410,235,350][k]
  fillPatch(c,a,imgs[textures[k]],size,k===3&&i%2===0&&a.name!=='内蒙古'?Math.PI/2:0)
  if(national&&k===0){c.fillStyle='rgba(20,90,169,.17)';c.fill('evenodd')}
  const dim=!counts[a.name]&&!national
  if(dim||k===3||!counts[a.name]||i%3===0){
   c.fillStyle=dim?'rgba(1,16,40,.70)':!counts[a.name]?'rgba(1,19,47,.32)':k===3?'rgba(5,36,82,.16)':'rgba(47,100,175,.20)'
   c.fill('evenodd')
  }
 })
 path(c,map.arcs,false)
 stitch(c,small?3.4:2.55,false)
 if(map.list.some(a=>a.extra.length)){
  c.beginPath();c.rect(879,566,113,172);stitch(c,small?2.3:1.8,false)
  for(const a of map.list)if(a.extra.length){path(c,a.extra,true);c.fillStyle='#e3d8b8';c.fill();stroke(c,'#fff1d0',.88)}
 }
 c.restore()
}
function shortName(name){
 return name.replace(/(毛南族|土家族|苗族|彝族|藏族|白族|蒙古族?|哈尼族|布依族|傣族|回族|柯尔克孜|朝鲜族|壮族|侗族|羌族|瑶族|仡佬族|维吾尔族|满族|哈萨克).*自治[州县旗]$/,'').replace(/(地区|自治州|市)$/,'')
}
function paint(c,map,imgs,counts,active,small){
 const chosen=map.list.find(a=>a.name===active&&a.name),w=small?3.5:2.6
 c.save()
 if(chosen&&chosen.rings.length){
  path(c,chosen.rings,true)
  c.fillStyle='#c5520e';c.fill('evenodd');fillPatch(c,chosen,imgs.ember,255,0)
  stitch(c,w*1.3,true)
 }
 for(const a of map.list){
  if(!a.name||!counts[a.name]||a===chosen||!a.rings.length)continue
  const rad=small?6.8:(map.cn?3.25+Math.min(1.45,counts[a.name]/10):5.4)
  c.beginPath();c.arc(a.x,a.y+1,rad+1.1,0,Math.PI*2);c.fillStyle='#031634';c.fill()
  c.beginPath();c.arc(a.x,a.y,rad,0,Math.PI*2);c.fillStyle='#dfc69f';c.fill()
  c.beginPath();c.arc(a.x-.17*rad,a.y-.27*rad,rad*.73,0,Math.PI*2);c.fillStyle='#fff9e5';c.fill()
 }
 const labels=[],drawn=[]
 const entries=map.list.filter(a=>a.rings.length&&a.name&&(a===chosen||(!map.cn&&counts[a.name]))).sort((a,b)=>a===chosen?-1:b===chosen?1:a.y-b.y)
 for(const a of entries){
  const focus=a===chosen,t=shortName(a.name),size=small?(focus?40:31):map.cn?31:focus?28:21
  const width=size*t.length+12
  let u=Math.min(Math.max(width/2+7,a.x),990-width/2),v=a.y-(focus?0:size*1.07)
  const fit=(x,y)=>!drawn.some(b=>Math.abs(b.x-x)<(b.w+width)/2+4&&Math.abs(b.y-y)<size*1.45)
  if(!fit(u,v)||v<25){
   for(const step of [1,-1,2,-2,3,-3,4,-4,5,-5]){
    let vv=v+step*size*1.52
    if(vv>30&&vv<740&&fit(u,vv)){v=vv;break}
   }
  }
  if(!fit(u,v)&&!focus)continue
  drawn.push({x:u,y:v,w:width})
  if(Math.abs(a.y-v)>size*1.32||Math.abs(a.x-u)>12){
   c.beginPath();c.moveTo(a.x,a.y);c.lineTo(u,v);stroke(c,'#f8efd5',1.9)
  }
  c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px "Songti SC", serif'
  c.lineJoin='round';c.lineWidth=small?8:4.2;c.strokeStyle=focus?'rgba(103,36,3,.75)':'#041932'
  c.strokeText(t,u,v);c.fillStyle='#fff9e4';c.fillText(t,u,v)
  labels.push({name:a.name,x:u,y:v,w:width,h:size*1.37})
 }
 c.restore();return labels
}
function hit(map,labels,x,y,radius,counts){
 const label=labels.find(l=>Math.abs(l.x-x)<l.w/2&&Math.abs(l.y-y)<l.h/2)
 return label?map.list.find(a=>a.name===label.name):locate(map,x,y,radius,counts)
}
function connection(c,x,y,u,v,w,vertical){
 c.save();c.beginPath();c.moveTo(x,y)
 const d=u-x,h=v-y
 if(vertical)c.bezierCurveTo(x-5,y+h*.75,u-45,v+51,u,v)
 else {
  c.bezierCurveTo(x+d*.13,y+86*w/4,x+d*.26,y-29*w/4,x+d*.44,y+23*w/4)
  c.bezierCurveTo(x+d*.75,y+140*w/4,u-d*.16,v-19*w/4,u,v)
 }
 stitch(c,w,true);c.restore()
}
function layer(db,province,city){
 if(!province)return {key:'全国',field:'province'}
 if(city&&db[province+'/'+city])return {key:province+'/'+city,field:'county'}
 return {key:province,field:'city'}
}
const lib={unpack,locate,hit,drawBase,paint,connection,stitch,textures,layer,shortName,contains}
if(typeof module!=='undefined'&&module.exports)module.exports=lib
else scope.Thread=lib
})(typeof window!=='undefined'?window:null)

