
'use strict'
const Guide=(()=>{
 const homeTitle=document.title
 const active=v=>v==='guide'||v==='plan'
 const title=v=>(v==='plan'?'乡村工匠「焕青计划」':'什么是乡村工匠？')+'｜寻匠中国'
 const asset=n=>window.guideFiles?.[n]||'guide/'+n
 function filmURL(){
  const packed=document.getElementById('packed-film')
  if(!packed)return 'https://soulmap.games/xunjiang/guide/they-say.mp4'
  const data=packed.textContent,parts=[],size=65536
  for(let i=0;i<data.length;i+=size){
   const bytes=atob(data.slice(i,i+size)),part=new Uint8Array(bytes.length)
   for(let j=0;j<part.length;j++)part[j]=bytes.charCodeAt(j)
   parts.push(part)
  }
  const url=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}))
  window.guideFiles['they-say.mp4']=url
  packed.remove()
  return url
 }
 const refs={
  definition:'https://www.liannan.gov.cn/gzsn/snzc/content/post_1644688.html',
  master:'https://www.moa.gov.cn/nybgb/2023/202309/202310/P020231020359205923193.pdf#page=19',
  ministry:'https://rss.moa.gov.cn/tzgg/202403/t20240312_6451154.htm',
  list:'https://wlt.xinjiang.gov.cn/wlt/gzdt/202610/79536ea2adab4a4bbfddb30384536ad2.shtml',
  training:'https://nync.yn.gov.cn/html/2026/gongshigonggao_0323/1425137.html?cid=3001',
  program:'https://www.ntv.cn/content/1/652/991652130.html',
  premiere:'https://www.chinasilk.com/newsinfo/9096237.html',
  fair:'https://nyt.hubei.gov.cn/bmdt/yw/mtksn/202606/t20260604_5951400.shtml',
  anji:'https://nynct.xizang.gov.cn/xwzx/bmdt/202606/t20260603_543624.html'
 }
 const out=(url,label,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true"> ↗</span></a>`
 const films=[
  ['x5b08bfe4f','王伯杨','广西桂林','漆器','飞花摘叶 皆可成器',2620095,'15:55','一片叶子，怎样留在漆器上？'],
  ['x6cbe5555c','李艳垒','内蒙古赤峰','笤帚轧制','风起草原 织歌未央',2677357,'16:44','做一把趁手的笤帚，有哪些讲究？'],
  ['x3c11f2408','张忠芳','贵州遵义','仡佬绣','梦圆仡佬绣',2723582,'15:56','不打草稿，如何数着经纬线绣出花纹？'],
  ['x55cc508de','李国伟','云南保山','永子','沸鼎凝丹 棋妙无穷',2774136,'16:30','李国伟手里的永子，怎样颗颗成形？']
 ]
 const arrow='<span class="g-arrow" aria-hidden="true">→</span>'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 // Four stitched emblems for the documentary, not film frames.
 function motif(i){
  const graphics=[
   `<path fill="#973f29" d="M-65-17Q-61 37-19 42V50H19V42Q61 37 65-17Z"/><ellipse cy="-17" rx="65" ry="17" fill="#46212a"/><ellipse cy="-16" rx="56" ry="12"/><path d="M-61 0Q0 28 61 0M-54 13Q0 39 54 13M-20 41Q0 44 20 41"/><g transform="translate(6 -15) rotate(-22)"><path d="M-35 2Q-14-42 44-38Q35-2-35 2Z" fill="#607652"/><path d="M-47 10L44-38M-18-5L-12-23M-4-12L4-31M12-21L21-35M-18-5L0-3M-3-13L14-11M14-22L29-22"/></g>`,
   `<g transform="rotate(25)"><path d="M-6-10V-60Q0-75 6-60V-10" fill="#604333"/><path d="M-11-16Q-19 25-50 51Q0 74 50 51Q16 24 11-16Z" fill="#a86224"/>${repeat(19,k=>`<path d="M${k-9} -12Q${(k-9)*1.6} 20 ${(k-9)*5.3} ${60-Math.abs(k-9)}"/>`)}<path d="M-23 10Q0 23 23 10L31 24Q0 40-31 24Z" fill="#963f31"/><path d="M-26 14Q0 27 26 14M-28 20Q0 33 28 20"/><rect x="-13" y="-20" width="26" height="9" fill="#913426"/></g>`,
   `<circle r="63" fill="#213858"/><circle r="58" stroke-dasharray="3 4"/><g stroke-linejoin="miter">${repeat(8,k=>`<g transform="rotate(${45*k})"><path fill="${k%2?'#b04f46':'#377f7d'}" d="M0-54L13-40L10-27L0-15L-10-27L-13-40Z"/><path d="M0-47L6-37L0-26L-6-37Z"/><path d="M-18-46L-21-49L-24-43L-19-41Z"/></g>`)}</g><path d="M0-15L15 0L0 15L-15 0Z" fill="#c67337"/><circle r="5"/>`,
   `<g transform="rotate(-12)"><rect x="-58" y="-56" width="116" height="112" fill="#985f30"/>${repeat(7,k=>`<path stroke-width="1" d="M-47 ${k*15-45}H47M${k*15-45}-45V45"/>`)}${[[0,0],[1,1],[2,0],[0,1],[-1,-1],[1,-1],[2,1],[-1,0],[-2,1],[-1,2],[0,2],[0,3]].map(([x,y],j)=>`<circle cx="${x*15}" cy="${y*15}" r="7.2" stroke-width=".7" fill="${j%2?'#fff0cb':'#0b1f31'}"/>`).join('')}</g><ellipse cx="-58" cy="34" rx="21" ry="18" fill="#101c26"/><path d="M-72 32Q-69 21-56 22"/><ellipse cx="-32" cy="53" rx="20" ry="17" fill="#fff0cb"/>`
  ]
  return `<svg class="g-emblem" viewBox="-112 -80 224 160" aria-hidden="true"><g fill="none" stroke="#ffe0a1" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">${graphics[i]}</g></svg>`
 }
 function ep([id,name,place,craft,heading,key,time,prompt],i){
  const url='https://www.bilibili.com/bangumi/play/ep'+key
  return `<div class="g-episode">
   <a class="g-watch" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="在哔哩哔哩观看第${i+1}集《${heading}》，${name}">
    <div class="g-frame"><i>第 0${i+1} 集</i>${motif(i)}<span class="g-len">${time}</span><span class="g-play"></span></div>
    <h3>${heading}<span aria-hidden="true"> ↗</span></h3><p>${prompt}</p>
   </a>
   <button class="g-credit" data-person="${id}" aria-label="查看${name}的档案"><span>${name}</span><small>${place} · ${craft}</small>${arrow}</button>
  </div>`
 }
 const sources25=[
  ['2022',refs.definition,'关于推进乡村工匠培育工作的指导意见','国家乡村振兴局、农业农村部等八部门 · 国乡振发〔2022〕16 号 · 连南瑶族自治县政府转载'],
  ['2023',refs.master,'乡村工匠“双百双千”培育工程实施方案','农业农村部等七部门 · 农乡振发〔2023〕2 号 · 农业农村部公报第 19–21 页（PDF）'],
  ['2024',refs.ministry,'农业农村部关于加强新时代农业农村高技能人才工作更好支撑加快建设农业强国的意见','农业农村部官网 · 见第（十一）项「加强乡村建设和传统技艺高技能人才队伍建设」'],
  ['2026',refs.training,'云南如何推荐全国乡村工匠名师宣传选树和培育对象人选','云南省农业农村厅 · 推荐公示实例 · 依据七部门《关于做好乡村工匠培育和宣传选树工作的通知》（农帮扶发〔2025〕2 号）']
 ]
 const crafts25=[
  ['刺绣印染','绣花、印花布'],['纺织服饰','织锦、做布鞋'],['编织扎制','编竹帽、编草篮'],
  ['雕刻彩绘','木雕、年画'],['传统建筑','民居营造、嵌瓷'],['金属锻铸','打铁、锻银饰'],
  ['剪纸刻绘','剪窗花、做芦苇画'],['陶瓷烧造','制陶、烧瓷'],['文房制作','做毛笔、制砚台'],
  ['漆器髹饰','给器物上漆'],['印刷装裱','活字印刷、碑拓'],['器具制作','做家具、制葫芦']
 ]
 const other25=name=>`<button data-field="${name}">${name}</button>`
 const cases25=[
  ['一片瓷','x8bf1528ef','a138-20f9d96','149','嵌瓷','广东汕头','把老手艺用在今天','屋脊上的荷花，怎么走进了画框？','在潮汕，抬头能在屋脊上看见碎瓷拼成的花鸟。许少雄把嵌瓷做成了一幅可以挂在家里的画。','看《君子之风》里那片最大的荷叶。沿着叶脉走一圈，你会发现，有些叶脉正好落在两片瓷相接的地方。','许少雄《君子之风》· 作品实拍'],
  ['一顶帽','x19893daf3','a145-ce2e7ad','','毛南族花竹帽','广西环江','教会下一双手','编好了帽子，谁还会编帽檐上的花纹？','一顶竹帽能遮阳。要把连心结、吉祥鸟也编进帽子里，还得有人记得竹篾在哪儿挑起、在哪儿压下。','谭素娟跟着老艺人谭顺美学编花竹帽，找回了许多老纹样。如今，轮到她把这些编法一道道教给新学员。','谭素娟与花竹帽 · 人物插画'],
  ['一只包','x42763e2cb','a131-61290f8','134','周氏针编','湖南衡阳','让乡亲在家门口学手艺','一只手提包，可以从哪一针开始？','先看包上的一朵花，再看花外面的一圈方边。一片片钩花连起来，就成了可以背出门的包。','肖跃莲遇到不方便出门的学员，就把钩针和线送上门。学会一片小小的钩花，也就迈出了在家接活的第一步。','肖跃莲的拼花手提包 · 作品实拍']
 ]
 function scene25(n){
  const [tag,id,work,photo,skill,place,action,q,one,two,caption]=cases25[n]
  const maker=P.find(p=>p.id===id),file='p'+photo+'.webp'
  const src=photo?(window.workFiles?.[file]||'works19/'+file):maker.art
  return `<div class="story25"><figure><button data-work="${work}" aria-label="查看${maker.name}的作品资料"><img src="${esc(src)}" alt="${caption}" loading="lazy"></button><figcaption>${caption}</figcaption></figure>
   <div><div class="where25">${place}　/　${skill}</div>
    <h3>${q}</h3><p>${one}</p><p>${two}</p>
    <div class="take25">${action}</div>
    <div class="links25"><button data-person="${id}">认识${maker.name} ${arrow}</button><button data-work="${work}">看作品资料 ${arrow}</button></div>
   </div></div>`
 }
 const faculty25=[
  ['11 月 14 日','汪星宇','乡村笔记创始人、焕青计划发起人','乡村工匠 AI 实战','怎样把师傅讲的一段话整理成作品介绍？'],
  ['11 月 15 日','包爽、雁鸿','包爽 · 手作课程设计　雁鸿 · 成都银花丝传统技艺传承人','手艺与文旅、视频创作','游客只有半天时间，可以亲手做完哪一步？'],
  ['11 月 21 日','别传承、熙哥家','别传承 · 品牌传播　熙哥家 · 传统手艺短视频创作团队','账号定位与短视频表达','一道工序拍上几小时，最值得留下的是哪几秒？'],
  ['11 月 22 日','蔡青、孙遥','蔡青 · 传统手艺出海策划　孙遥 · 品牌营销与产品设计','国际交流与小红书运营','第一次见这件器物的人，怎样才能一眼看懂它的用处？'],
  ['11 月 28 日','王永蒙、闫方博','王永蒙 · 北京西海美术馆副馆长　闫方博 · 作家、编剧、导演','艺术品牌与工匠故事','一个人几十年的手艺，可以从哪个生活片段讲起？'],
  ['11 月 29 日','李思鹏、阿白','产品与品牌实践','产品升级与品牌创新','一件老物件放进今天的家，哪些地方值得重新设计？'],
  ['12 月 5 日','辛嘉宝、王妙','辛嘉宝 · 青年主持人　王妙 · 《中国乡村振兴》杂志社副社长','媒体传播与社会资源整合','要让媒体讲好一门手艺，工坊可以准备哪些素材？'],
  ['12 月 6 日','孟超、阎玉婷','孟超 · 青年雕塑家　阎玉婷 · 策展人、新媒体艺术家','艺术乡建与艺术品线下店经营','一家店怎样让路过的人愿意坐下来，看看师傅做活？']
 ]
 const first25=['汪星宇','包爽','雁鸿','别传承','熙哥家','蔡青','孙遥','王永蒙','闫方博','辛嘉宝','王妙','孟超']
 const voices25=()=>`<section class="part25" id="voices" tabindex="-1" aria-labelledby="voice-title">
  <div class="g-kicker">焕青计划　/　同行的人</div>
  <h2 id="voice-title">第一批乡村工匠公益推荐官</h2>
  <div class="read25 prologue25"><div><button class="pin25" data-work="c049-28970f3"><img loading="lazy" width="540" height="360" src="${window.workFiles?.['p4003-s.webp']||'works19/p4003-s.webp'}" alt="张荣芳的竹丝胸针，红绿相间的竹丝盘成一朵花"><small>张荣芳 · 竹丝胸针　/　出自蔡青《乡村工匠出海复盘》</small></button></div><div>
    <p>2026 年 5 月 30 日，浙江安吉鄣吴村。中国乡村发展基金会向首批公益推荐官颁发了聘书。</p>
    <p>推荐官走进工坊，记录手艺，也帮师傅把作品带到新的地方。这是焕青计划里的公益角色。</p>
    <h3>竹丝编成胸针，走进柏林</h3>
    <p>11 月，公益推荐官蔡青把七位工匠的作品带到了马德里和柏林。平时用来编器皿的竹丝，在张荣芳手里变成了别在衣襟上的胸针，也出现在柏林展的选品里。</p>
    <div class="links25"><button data-work="c049-28970f3">看张荣芳的竹丝胸针 ${arrow}</button></div>
   </div></div>
  <div class="roll25">
   <h3>首批推荐官中的公益课老师</h3>
   <p>${first25.map(name=>`<button data-speaker="${faculty25.findIndex(row=>row[1].split('、').includes(name))}">${name}</button>`).join('')}</p>
   <small>点名字看课程。这里节选的是首批推荐官中参与第一期公益课的老师与团队，按授课顺序排列。</small>
  </div>
  <div class="read25 nights25">
   <div><div class="g-kicker">2026 年 11 月 — 12 月</div><h3>八个晚上，<br>和师傅一起上课</h3>
   <p>推荐官和特邀讲师一起，给工匠们上了 15 讲线上公益课。点开每一晚的名字，看看他们带来的主题。</p></div>
   <div class="asks25">${faculty25.map(([date,who,bio,topic,ask],i)=>`<details id="night-${i}" ${i===0?'open':''}><summary><span><span class="night-date25">${date}</span>${who}</span></summary><h4>${topic}</h4><small>${bio}</small><p>课后想一想　${ask}</p></details>`).join('')}</div>
  </div>
 </section>`

 function flourish(){
  return `<svg class="g-thread" viewBox="0 0 860 99" preserveAspectRatio="none" aria-hidden="true"><path id="glide" d="M-5 88C101 92 231 6 315 45S378 108 411 78C447 46 376 37 396 79C421 130 537 7 613 44S748 82 864 0" fill="none" stroke="#e99149" stroke-width="2"/><use href="#glide" stroke-dasharray="3 4" transform="translate(0 -4)" opacity=".6"/></svg>`
 }
 const pages25={
  guide:()=>`  <article id="craft-reader" aria-labelledby="what-is">
   <div class="g-opening">
    <figure><img src="${asset('hands.jpg')}" fetchpriority="high" width="1920" height="862" alt="木匠推着刨子，木板上卷起一朵刨花"><figcaption>《他们说，年轻人不会喜欢》动画剧照</figcaption></figure>
    <div class="g-inner g-front">
     <div class="g-kicker">寻匠中国　／　认识乡村工匠</div>
     <h1 id="what-is">什么是<br><em>乡村工匠</em>？</h1>
     <p>乡村工匠，是扎根乡村的手艺人。他们把老手艺用在今天的生活里，也把本事教给乡亲，让更多人能在家门口靠手艺挣钱。</p>
     <p>在潮汕，碎瓷能在屋脊上拼成花。到了许少雄手里，花又开在了画框里。</p>
     <div class="g-shortcuts"><button data-chapter="stories">看这朵花 ${arrow}</button><button data-chapter="policy">读政策 ↓</button><button data-chapter="cinema"><span class="g-play"></span>看纪录片</button></div>
    </div>${flourish()}
   </div>
   <div class="g-paper">
    <div class="g-inner g-bios">
     <section id="policy" tabindex="-1" aria-labelledby="basis-title">
      <div class="g-kicker">壹　/　政策里的乡村工匠</div>
      <div class="read25">
       <div><h2 id="basis-title">谁算得上<br>乡村工匠？</h2><div class="inside25"><button data-chapter="crafts">哪些手艺算？ ↓</button><button data-chapter="titles">工匠和名师有何区别？ ↓</button></div></div>
       <div>
        <p>师傅把工坊开到县城，还算乡村工匠吗？</p>
        <p>有可能。2022 年，国家乡村振兴局、农业农村部等八部门印发的《关于推进乡村工匠培育工作的指导意见》，把目光放在<strong>县域内从事传统工艺和乡村手工业</strong>的人身上。</p><p>工坊的地址只是线索。更重要的是，师傅是否扎根农村，能否把手艺传下去、用起来，还能给当地产业和乡亲的就业带来什么改变。</p>
        <div class="note25">${out(refs.definition,'八部门《指导意见》第二部分 · 范围与资格')}</div>
        <blockquote>加快培育乡村工匠，指导各地挖掘一批传统工艺和乡村手工业者。</blockquote>
        <div class="note25">${out(refs.ministry,'农业农村部 · 2024 年 3 月 · 第（十一）项')}</div>
        <p>为什么政策要支持一间小小的工作室？有了教手艺的地方，一位师傅掌握的技艺，就有机会变成一群人的生计。</p>
       </div>
      </div>
     </section>
     <section id="stories" class="part25" tabindex="-1" aria-labelledby="story-title">
      <div class="g-kicker">贰　/　手艺人的回答</div>
      <div class="g-line"><h2 id="story-title">从三件小物，认识三位老师</h2><button data-view="book">浏览人物名录 ${arrow}</button></div>
      <div class="choices25" role="group" aria-label="选择一件小物">${cases25.map((c,i)=>`<button data-object="${i}" aria-controls="example25" aria-pressed="${!i}"><i>0${i+1}</i> ${c[0]}</button>`).join('')}</div>
      <div id="example25" aria-live="polite" aria-atomic="true">${scene25(0)}</div>
     </section>
     <section class="part25" id="crafts" tabindex="-1" aria-labelledby="craft-title">
      <div class="g-kicker">叁　/　身边的手艺</div>
      <div class="g-line"><h2 id="craft-title">除了刺绣和竹编，还有哪些？</h2></div>
      <p>修一座老屋，刻一方印，做一支毛笔，都能在政策列举的手艺中找到位置。点开下面任一门类，就能找到做这门手艺的老师。</p>
      <div class="fields25">${crafts25.map(([name,detail])=>`<button data-field="${name}"><strong>${name}</strong><span>${detail}</span>${arrow}</button>`).join('')}</div>
      <p class="scope25">2022 年《指导意见》列举了上面 12 个领域，各地还可以结合实际拓展。本站名录还收录了${other25('食品制作')}和${other25('中药炮制')}的老师。</p>
     </section>
     <section class="part25 read25" id="titles" tabindex="-1" aria-labelledby="names-title">
      <div><div class="g-kicker">肆　/　读懂称谓</div><h2 id="names-title">名字前面的称号，<br>该怎么看？</h2></div>
      <div class="asks25">
       <details open><summary>乡村工匠和乡村工匠名师，有什么区别？</summary>
        <p>乡村工匠是一个更大的群体。名师从中遴选，除了手上的功夫，还看传艺带徒、发展当地产业和带动乡亲增收的成效。</p>
        <p>比如，2023 年的“双百双千”方案把人和教手艺的地方放在一起培育。两个“百”指百名大师、百个大师传习所，两个“千”指千名名师、千个名师工作室。这是当时提出的目标。</p>
        <div class="note25">${out(refs.master,'农业农村部公报 · 方案第 19–21 页（PDF）')}</div>
       </details>
       <details><summary>一定得是非遗代表性传承人吗？</summary>
        <p>不一定。八部门的指导意见也把符合条件的乡村手工业者、传统艺人列入范围。比如，一位编竹器的师傅即使没有非遗传承人称号，也可以按当地条件申请。具体认定还要经过审核、评选和公示等程序。</p>
        <div class="note25">${out(refs.definition,'八部门《指导意见》第二部分 · 资格与程序')}</div>
       </details>
       <details><summary>名单上写着“公示”或“培育对象”，是什么意思？</summary>
        <p>“拟推荐”“拟认定”表示名单仍在相应程序中。“培育对象”指入选培养名单。以 2026 年为例，七部门分别公布了宣传选树对象和培育对象。介绍一位老师时，请保留原公告里的年份、层级和完整称谓。</p>
        <div class="note25">${out(refs.list,'新疆文旅厅 · 2026 年名单实例')}</div>
       </details>
       <details><summary>家乡有位好师傅，怎样让大家认识他？</summary>
        <p>先问问师傅愿不愿意分享。挑一件作品，记下谁做的、用什么做、哪一步最费功夫。经本人同意后，可以向寻匠中国提交资料，由项目方审核后展示。网站收录与政府认定分开办理。申请认定，请查看当地农业农村部门当年的通知。</p>
        <div class="note25"><a href="https://soulmap.games/gongjiang/">填写工匠资料 ↗</a></div>
       </details>
      </div>
     </section>
     <section class="part25 library25" aria-labelledby="lib25">
      <div class="g-kicker">政策索引　/　按时间阅读</div>
      <h2 id="lib25">政策原文与地方实例</h2>
      ${sources25.map(([yr,href,caption,origin])=>`<a href="${href}" target="_blank" rel="noopener noreferrer"><i>${yr}</i><span>${caption}<small>${origin}</small></span><b aria-hidden="true">↗</b></a>`).join('')}
     </section>
    </div>
   </div>
   <section class="g-inner g-cinema" id="cinema" tabindex="-1">
    <div class="g-kicker">伍　/　农影放映室</div>
    <div class="g-line"><h2>《乡村有工匠》</h2>${out(refs.program,'农视网节目介绍')}</div>
    <p class="g-lede">农业农村部帮扶司指导，中国农业电影电视中心承制。第一季共四集，点击片名到哔哩哔哩观看，点击姓名认识片中的老师。</p>
    <div class="g-reel">${films.map(ep).join('')}</div>
    <button class="g-down" data-view="plan">下一章　焕青计划 ${arrow}</button>
   </section>
  </article>
`,
  plan:()=>`  <section class="g-paper g-plan" id="huanqing">
   <div class="g-inner">
    <div class="g-planhead"><span>寻匠中国　／　焕青计划</span><button data-view="guide">← 认识乡村工匠</button></div>
    <div class="g-plan-intro"><div>
     <div class="g-kicker">当手艺遇到年轻人</div>
     <h1>什么是<span>焕青计划</span>？</h1>
     <p>一位师傅带来手艺，年轻人带来自己想用的东西。两个人坐到一张桌边，试着做出一件彼此都喜欢的作品。</p>
     <p>2026 年 5 月 30 日，乡村工匠“焕青计划”在浙江安吉启动，现场发布十项创新公益行动。通过产品共创、市集交流和电商培训，工匠有机会认识年轻顾客，年轻人也能参与设计、体验和传播。</p>
    <div class="links25"><button data-chapter="voices">认识第一批公益推荐官 ${arrow}</button></div>
    </div><div class="g-movie">
     <div class="g-screen"><video preload="none" playsinline controls poster="${asset('poster.jpg')}" aria-label="短片《他们说，年轻人不会喜欢》"></video>
     <button id="play-film" aria-label="播放《他们说，年轻人不会喜欢》"><span class="g-play"></span><small>播放短片　03:32</small></button></div>
     <div class="g-line"><h3>《他们说，年轻人不会喜欢》</h3><small>焕青计划 · 动画短片</small></div>
     <p id="g-error" hidden role="status">未能载入影片。<a href="https://soulmap.games/xunjiang/guide/they-say.mp4" target="_blank" rel="noopener">在新窗口打开短片 ↗</a></p>
    </div></div>
    ${voices25()}
    <div class="g-anji"><div class="g-swatch"><img src="${asset('table.jpg')}" alt="动画短片里，年轻人与木匠师傅在木工桌前一起雕刻" loading="lazy"><small>《他们说，年轻人不会喜欢》动画剧照</small></div><div>
      <div class="g-kicker">浙江安吉　/　市集现场</div><h3>一枚胸针，能让谁停下脚步？</h3>
      <p>在安吉鄣吴村的市集上，孔海兰带来了阳新布贴做的布老虎和虎头帽，陈广英把英山缠花做成胸针和发簪。工匠当场演示，买手和文创商家也在摊前一起挑选、商量合作。</p>
      <p>来自西藏的南木珍也参加了这次活动。她手里的羊毛，又能变成什么？</p>
      <button class="g-textlink" data-person="xa243f61ec">认识南木珍 ${arrow}</button>
    </div></div>
    <div class="g-refs"><strong>活动记录</strong><a href="https://soulmap.games/gongjiang/">填写工匠资料 ↗</a>${out(refs.premiere,'启动仪式') }${out(refs.fair,'湖北省农业农村厅 · 安吉市集') }${out(refs.anji,'西藏自治区农业农村厅 · 南木珍参会')}</div>
   </div>
  </section>
`
 }
 const chapters25={guide:['policy','stories','crafts','titles','cinema'],plan:['voices']}
 function valid(view,key){return !!chapters25[view]?.includes(key)}
 function markup(){
  return `<div id="guide-page" data-mode="${s.view}">
  ${pages25[s.view]()}
  <div class="g-inner g-finish"><h2>你的家乡，有哪位手艺人？</h2><div><button data-view="map">回到名师地图 ${arrow}</button><button data-view="book">查找人物 ${icon('search')}</button></div></div>
  </div>`
 }
 function mount(root){
  root.innerHTML=markup()
  if(s.view==='guide'){
   selectObject()
   return
  }
  const vid=root.querySelector('video'),play=root.querySelector('#play-film'),error=root.querySelector('#g-error')
  const fail=()=>{play.hidden=true;vid.controls=true;error.hidden=false}
  vid.controls=false
  play.onclick=()=>{
   if(!vid.hasAttribute('src')){
    vid.src=filmURL()
    error.querySelector('a').href=vid.src
   }
   vid.controls=true;play.hidden=true
   vid.play().catch(e=>{if(e.name!=='AbortError')fail()})
  }
  vid.addEventListener('error',fail)
  vid.onended=()=>{vid.controls=false;play.hidden=false;vid.currentTime=0}
 }
 function pause(){document.querySelector('#guide-page video')?.pause()}
 function selectObject(){
  const n=cases25.findIndex((c,i)=>s.object===String(i))
  const index=n<0?0:n,host=document.getElementById('example25')
  if(host&&host.dataset.n!==String(index)){
   if(index!==0||host.hasAttribute('data-n'))host.innerHTML=scene25(index)
   host.dataset.n=String(index)
   document.querySelectorAll('.choices25 button').forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
  }
 }
 function align(){
  if(!valid(s.view,s.chapter))return
  const anchor=document.getElementById(s.chapter)
  anchor?.focus({preventScroll:true})
  anchor?.scrollIntoView({block:'start'})
 }
 function act(b){
  const d=b.dataset
  if(valid(s.view,d.chapter)){
   pause()
   go({...defaults,view:s.view,chapter:d.chapter,object:d.chapter==='stories'?'':s.object},s.chapter===d.chapter)
  }else if(d.object!==undefined&&s.view==='guide'){
   s.object=d.object==='0'?'':d.object
   history.replaceState(history.state,'',url());selectObject()
  }else if(d.speaker!==undefined){
   const el=document.getElementById('night-'+d.speaker)
   if(el){
    el.open=true
    el.querySelector('summary').focus({preventScroll:true})
    el.scrollIntoView({block:'center'})
   }
  }else if(d.field&&P.some(p=>p.category===d.field)){
   pause()
   go({...defaults,view:'book',cat:d.field},false,true)
  }else return false
  return true
 }
 return {homeTitle,title,active,mount,pause,align,act,valid,selectObject}
})()

