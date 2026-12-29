// Keep literal queries intact. Only a missing name/term can activate a geographic
// or catalogue suggestion. Match an actual district, never a substring of a name.
const queryGuide=(()=>{
 let regions,keys,profiles,prior,readyFor
 const geoNames=name=>name?[name,name.replace(/(地区|自治州|自治县|新区|特别行政区|市|区|县|旗|盟)$/,'')].filter(x=>x.length>=2):[]
 function prepare(){
  profiles=P.map(p=>({p,titles:Works.titles(p).map(simplify),fields:[p.craft,p.category,...p.tags].filter(Boolean).map(simplify)}))
  regions=new Map()
  for(const {p} of profiles){
   for(const name of [p.province,...geoNames(p.city),...geoNames(p.county)]){
    if(!name)continue
    if(!regions.has(name))regions.set(name,new Set())
    regions.get(name).add(p.id)
   }
  }
  keys=[...regions.keys()].sort((a,b)=>b.length-a.length)
  readyFor=P
 }
 const allTerms=(text,terms)=>terms.every(word=>text.includes(simplify(word)))
 function search(text){
  const terms=literalQuery(text),exact={text,terms,caption:'',ids:null}
  if(!text.trim()||text.length>80||!Works||!P[0]?.index)return exact
  if(P.some(p=>allTerms(p.index,terms)))return exact
  const clean=simplify(text).replace(/^(广西壮族自治区|宁夏回族自治区|新疆维吾尔自治区|内蒙古自治区|西藏自治区)/,a=>a.startsWith('内蒙古')?'内蒙古':a.slice(0,2))
  if(clean.length<4||clean.length>48)return exact
  if(readyFor!==P)prepare()
  function locate(which,rest){
   if(rest.length<2)return null
   const ids=new Set()
   for(const p of P)if(which.every(r=>regions.get(r).has(p.id))&&p.index.includes(rest))ids.add(p.id)
   const pair=which.concat(rest)
   return ids.size?{text,terms:pair,caption:pair.join(' + '),ids}:null
  }
  for(const place of keys){
   if(!clean.startsWith(place))continue
   let suffix=clean.slice(place.length)
   if(P.some(p=>p.province===place))suffix=suffix.replace(/^[省市]/,'')
   const bare=locate([place],suffix)
   if(bare)return bare
   for(const next of keys)if(suffix.startsWith(next)){
    const local=locate([place,next],suffix.slice(next.length))
    if(local)return local
   }
  }
  for(const place of keys)if(clean.endsWith(place)){
   const found=locate([place],clean.slice(0,-place.length))
   if(found)return found
  }
  if(clean.length>16||!/^[\u3400-\u9fff]+$/.test(clean))return exact
  for(const same of [false,true])for(let i=2;i<=clean.length-2;i++){
   const a=clean.slice(0,i),b=clean.slice(i)
   const ids=new Set()
   for(const {p,fields,titles} of profiles){
    if((same?titles:fields).some(t=>t.includes(a))&&titles.some(t=>t.includes(b)))ids.add(p.id)
   }
   if(ids.size)return {text,terms:[a,b],caption:a+' + '+b+(same?'（可分属不同作品）':''),ids}
  }
  return exact
 }
 return q=>{if(!prior||q!==prior.text)prior=search(q);return prior}
})()
function splitQuery(q){return queryGuide(q).terms}
function acceptsQuery(p){const ids=queryGuide(s.q).ids;return !ids||ids.has(p.id)}
