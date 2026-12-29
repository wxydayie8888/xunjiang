
function directGame29(){
 const p=new URLSearchParams(location.hash.slice(1))
 return p.get('view')==='lens'&&Array.from(p.keys()).every(k=>k==='view'||k==='step'||k==='from'||k==='isappinstalled')
}
if(!directGame29())first27.preview()
