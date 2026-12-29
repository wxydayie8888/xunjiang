(()=>{const p=new URLSearchParams(location.hash.slice(1))
 if(p.get('view')!=='lens'||p.has('person'))return
 if(performance.now()<1000&&Array.from(p.keys()).every(k=>['view','from','isappinstalled'].includes(k))){
  location.replace('/xunjiang/k/1/'+location.search)
  return
 }
 if(!navigator.connection?.saveData){
  const a=document.createElement('link')
  a.rel='preload';a.as='image';a.type='image/avif';a.href='/xunjiang/silk30-1.avif'
  document.head.appendChild(a)
 }
})()