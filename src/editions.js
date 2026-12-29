// Public reading copy. Never mirror the changing submission directory in Git.
const Editions=(()=>{
 const canonical="https://soulmap.games/xunjiang/"
 function link(title,hash){
   const a=document.createElement('a')
   a.href=canonical+hash
   a.textContent=title+' ↗'
   a.className='xj-live'
   a.rel='noreferrer'
   return a
 }
 function render(){
   document.getElementById('editions-list')?.remove()
   if(!['book','works'].includes(s.view)||s.work||s.author)return
   const anchor=s.view==='book'?$('.booknote'):$('.wk-look')
   if(!anchor)return
   const a=link(s.tier?'到正式站查看这个层级的最新来稿':'去正式站看老师新提交的自述与作品',url())
   a.id='editions-list'
   anchor.after(a)
 }
 function profile(person){
   if(!person?.id)return
   const bar=dialog.querySelector('.bio .bar,.mp-actions,.profile-links')
   if(!bar||dialog.querySelector('.xj-live'))return
   bar.after(link('到正式站查看最新资料','#person='+encodeURIComponent(person.id)))
 }
 return {render,profile}
})()
