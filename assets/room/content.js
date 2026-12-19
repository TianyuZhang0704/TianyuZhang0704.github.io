// Shared recording for both instruments while the band site is in progress.
const recording='https://drive.google.com/file/d/16DUvjyY9isBE_L6ZkxkR4dUZjXY8cyNR'
const startTime='1.584'
const museVideo='O2IuJPh6h_A'
const github='https://github.com/TianyuZhang0704'
const scholar='https://scholar.google.com/citations?user=XLjLBDsAAAAJ&hl=en'
const cv='https://drive.google.com/file/d/19oID4B_kLyEYdmsBd5vvFM-A7zXUHEJS/view?usp=sharing'
const focusAward='https://www.rochester.edu/newscenter/december-2026-faculty-awards-accolades-737812/'

export const labels={
  role:['Researcher & Game Designer','研究者 · 游戏设计师'],
  room:['My Room','小房间'],games:['Games','游戏作品'],research:['Research','科研'],about:['About Me','关于我'],
  help:['Drag to rotate · Click to explore','拖动旋转 · 点击探索'],touch:['Swipe to rotate · Tap to explore','滑动旋转 · 轻触探索'],
  sound:['Sound off','声音关'],on:['Sound on','声音开'],
  minus:['Zoom out','缩小'],reset:['Reset view','重置视角'],plus:['Zoom in','放大'],close:['Close','关闭'],
  bass:['My white bass','我的白色贝斯'],muse:['Muse poster','Muse 海报'],figure:['Ghost in the Shell','攻壳机动队手办'],
  sim:['Racing simulator','赛车模拟器'],piano:['Digital piano','电钢琴'],tablet:['Drawing tablet · 3D portfolio','数位板 · 三维作品集'],
  kojima:['Hideo Kojima’s games','小岛秀夫的游戏'],cat:['Studio cat','房间里的小猫'],
  next:['Next object','下一件物品'],previous:['Previous object','上一件物品'],
  inspect:['Drag to turn','拖动旋转']
}

// Store both translations beside the source links so each card stays in sync.
const games=[
  ['GEIST','Unreal Engine 5.7 · C++','geist/Title.png',
    'You wake up underground as E-1024, a four-legged robot. Repair circuits and explore the rooms still lit along the way to the surface in this third-person adventure.',
    '在这款单人第三人称探索游戏中，你将扮演从地下充电舱醒来的四足机器人 E-1024。修复电路，探索仍亮着灯的房间，寻找通往地表的路。',
    '#geist'],
  ['Reminiscence','Unity · Windows / macOS','Reminiscence.png',
    'Vini finds a box of damaged VHS tapes in his old room. In this single-player puzzle game, you piece together his childhood memories and make choices that shape his story.',
    'Vini 在旧房间发现了一箱损坏的 VHS 录像带。在这款单人叙事解谜游戏里，你要拼起他的童年记忆，每一次选择都会影响故事的走向。',
    'https://thepurplenebula.itch.io/reminiscence'],
  ['Ubisoft Toronto NEXT','2023 · Game Design Finalist','ubisoft_design.png',
    'My finalist submission includes the creative brief, design document and presentation. Look for the Ghost in the Shell reference in the character’s costume studies.',
    '这是我入围 Ubisoft Toronto NEXT 2023 游戏设计决赛的方案，包含创意简报、设计文档和演示稿。角色服装参考板里还藏着《攻壳机动队》。',
    github+'/Ubisoft-Toronto-Next-2023-Game-Design'],
  ['DoodleJump','CSC258 · Assembly','DoodleJump.jpg',
    'I built this vertical platformer in assembly for a computer organization course. The repository includes my source code and screenshots.',
    '我在计算机组成课程中用汇编语言实现的纵向跳跃游戏。仓库里保留了源代码和游戏截图。',
    github+'/DoodleJump']
]
const papers=[
  ['EmboDyverse',['CHI 2027 · Accepted','CHI 2027 · 已录用'],'embodyverse.webp',
    'When you squeeze an object in VR, what makes the hand feel like yours? We studied how the hand’s appearance and the object’s response shape that sense of embodiment.',
    '在 VR 里捏住一个物体时，怎样才会觉得眼前这只手就是自己的？我们研究了虚拟手的外观和物体的反馈如何影响这种具身感。',
    'profile.html#embodyverse',
    ['Tianyu Zhang', 'Yang Lu', 'Jiankun Yang', 'Yukang Yan']],
  ['FocusAdapt','UIST 2026 · Best Poster','FocusAdapt.png',
    'How can a headset hide a distraction without hiding something useful? FocusAdapt uses gaze and scene context to decide what stays visible.',
    '头显怎样才能隐藏干扰物，又不遮住有用的东西？FocusAdapt 结合视线和场景信息，决定哪些物体应该留在视野里。','https://doi.org/10.1145/3830397.3841867',
    ['Tianyu Zhang', 'Shutong Wu', 'Jiankun Yang', 'Zhen Bai', 'Yukang Yan']],
  ['A Systematic Review of Analogy Generation and Evaluation: Methods, Metrics, and Challenges','Findings of EMNLP 2026','emnlp-prisma.png',
    'We reviewed four decades of research on how people and machines generate analogies and how researchers judge their quality.',
    '我们系统回顾了四十年来的研究，梳理人和机器如何生成类比，以及研究者如何评估类比的质量。','https://aclanthology.org/2026.findings-emnlp.463/',
    ['Shutong Wu*', 'Tianyu Zhang*', 'Hecong Wang', 'Yang Lu', 'Jiankun Yang', 'Jiamu Tang', 'Zhen Bai']],
  ['Capability at a Glance','CHI 2026','capability.png',
    'We studied how the appearance of a VR avatar can tell people which actions it makes possible, even before they try them.',
    '在动手尝试之前，用户能否从虚拟化身的外观判断自己能做什么？我们据此提出了 VR 化身的设计指南。','https://doi.org/10.1145/3772318.3790609',
    ['Yang Lu', 'Tianyu Zhang', 'Jiamu Tang', 'Yanna Lin', 'Jiankun Yang', 'Longyu Zhang', 'Shijian Luo', 'Yukang Yan']],
  ['Adaptique','UIST 2025','adaptique.jpg',
    'A system for adapting object selection in VR as the context and the demands of a task change.',
    '在 VR 中，任务要求和周围环境会随时改变。Adaptique 会据此动态调整选取物体的交互方式。','https://doi.org/10.1145/3746059.3747790',
    ['Chao-Jung Lai', 'Mauricio Sousa', 'Tianyu Zhang', 'Ludwig Sidenmark', 'Tovi Grossman']],
  ['Who is to Blame','CSCW 2025','who2blame.jpg',
    'A review of the communication and coordination problems designers and developers encounter when they build software together.',
    '这篇综述梳理了设计师与开发者在共同构建软件时遇到的沟通和协作问题，以及改善协作的机会。','https://doi.org/10.1145/3711105',
    ['Shutong Zhang', 'Tianyu Zhang', 'Jinghui Cheng', 'Shurui Zhou']],
  ['Desk2Desk','UIST 2024','d2d.jpg',
    'We bring two distant workspaces together in mixed reality so collaborators can sit side by side, even when their physical desks differ.',
    '两张相隔很远、布置各异的书桌，如何变成并肩工作的空间？我们用混合现实和布局优化把它们连接起来。','https://doi.org/10.1145/3654777.3676339',
    ['Ludwig Sidenmark', 'Tianyu Zhang', 'Leen Al Lababidi', 'Jiannan Li', 'Tovi Grossman']],
  ['On-body microphones','WO2024138600A1 · 2024',null,
    'A patent application on using wearable microphones to improve audio playback and voice interaction with smart devices.',
    '一项利用穿戴式麦克风改善智能设备音频播放和语音交互的专利申请。','https://patents.google.com/patent/WO2024138600A1/en',
    ['Qiang Xu', 'Ting Li', 'Zhe Liu', 'Chenhe Li', 'Tianyu Zhang'],'patent']
]
export const collection={
  bass:['Music','音乐','Four strings, a white body and a pearly pickguard. The model is based on the bass I played in a photo taken under blue stage lights. Try the open strings below, from low E to G.',
    '白色琴身、珠光护板、四根弦。模型参考了我在蓝色舞台灯光下演奏的那把贝斯。点点下面四根空弦，从低音 E 听到 G。'],
  piano:['Music','音乐','At the piano I can play the bass line with my left hand and try out chords over it with my right. Try a few notes.',
    '从贝斯换到钢琴，左手可以继续走低音，右手同时试出和弦。点几下下面的琴键，听听这两个声部放在一起的感觉。'],
  muse:['Music','音乐','Listen to how the bass and handclaps lock together in the opening of “Time Is Running Out”. I picked the neon landscape of the Simulation Theory era for this wall.',
    '听听 Muse 的《Time Is Running Out》开头，贝斯和拍手声是怎么合在一起的。墙上这张海报用的是《Simulation Theory》时期的霓虹色。'],
  figure:['Collection','收藏','A little cyberpunk tribute to Ghost in the Shell. The 1995 film also appears on my reference board for a character’s tactical outfit in Ubisoft Toronto NEXT.',
    '这尊小手办是对《攻壳机动队》的致敬。做 Ubisoft Toronto NEXT 角色设计时，我把 1995 年的电影放进了战术服装的参考板。'],
  kojima:['Collection','收藏','Two games by Hideo Kojima sit on the shelf. Metal Gear turns being seen into a risk. Death Stranding turns the ground under your feet into a problem to solve.',
    '架子上摆了两款小岛秀夫的作品。《合金装备》里要时刻留意敌人的视线，《死亡搁浅》里，脚下的每一段路都值得仔细推敲。'],
  sim:['Play','游戏','A steering wheel, pedals and a bucket seat. The moment the wheel pushes back in a corner is a small example of something I study in HCI — how feedback changes our sense of control.',
    '方向盘、踏板和桶椅组成了模拟驾驶舱。入弯时方向盘传回的阻力，让人直观感受到人机交互中一个有意思的问题：反馈如何改变操控感？'],
  cat:['Room companion','房间伙伴','The moment I close my laptop, my little studio companion claims it as a chin rest.',
    '笔记本一合上，就成了猫猫的下巴托。它趴在灰垫子上，伸着爪子看我工作。']
}
export function content(key,cn,showRecording=false){
  const pick=(en,zh)=>cn?zh:en
  const label=k=>labels[k][Number(cn)]
  const link=(url,name)=>`<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`
  const heading=(category,name)=>`<small>${category}</small><h1 id="title">${name}</h1>`
  const geistHeading=title=>`<div class="geist-heading">
    <img src="images/engram-studios.png" alt="" width="125" height="106">
    <div>${title}<span>${pick('By ENGRAM STUDIOS','ENGRAM STUDIOS 出品')}</span></div>
  </div>`
  const byline=(authors,type)=>{
    const names=authors.map(author=>{
      const coFirst=author.endsWith('*')
      const name=coFirst?author.slice(0,-1):author
      const display=name==='Tianyu Zhang'?`<strong>${name}</strong>`:name
      return coFirst?`${display}<sup title="${pick('Co-first author','共同第一作者')}">*</sup>`:display
    })
    const prefix=type==='patent'?pick('Inventors · ','发明人 · '):''
    return `<p class="authors">${prefix}${names.join(', ')}</p>`
  }
  const row=([name,tag,img,en,zh,url,authors,type])=>{
    const title=`<small>${Array.isArray(tag)?pick(...tag):tag}</small><h2>${name} ${url.startsWith('#')?'→':'↗'}</h2>`
    return `<a class="project" href="${url}" ${url.startsWith('#')?'':'target="_blank" rel="noopener"'}>
      ${img?`<img alt="" src="images/${img}" loading="lazy">`:''}
      <div>${url==='#geist'?geistHeading(title):title}
        ${authors?byline(authors,type):''}
        <p>${pick(en,zh)}</p></div></a>`
  }
  if(key==='tablet'||key==='geist'){
    const geist=key==='geist'
    const works=geist?[
      ['Title','GEIST title screen overlooking District 07','GEIST 主菜单与第七区的城市废墟'],
      ['Hall','E-1024 in the sunlit central hall','E-1024 穿过光束下的中央大厅'],
      ['Departure','The exit to District 07 opens onto a dust storm','第七区出口外的橙色沙尘']
    ]:[
      [1,'Figures on a walkway facing rows of machines','栈道上的人影面对成排机械'],
      [2,'Aerial view of the industrial platforms','从上方俯瞰交错的工业平台'],
      [3,'A lone figure across from two mechanical arms','雾中，一人与两座机械臂相对'],
      [8,'A spacecraft between illuminated ribs','飞船穿过明亮的肋状结构'],
      [9,'A formation of ships beyond a lit gateway','光门外的飞船编队']
    ]
    const imagePath=id=>geist?`images/geist/${id}.png`:`images/3D_modeling${id}.jpg`
    const thumbs=works.map(([id,en,zh],i)=>
      `<button aria-pressed="${i===0}"><img src="${imagePath(id)}" alt="${pick(en,zh)}"></button>`).join('')
    const galleryTitle=geist
      ?geistHeading(heading('District 07 · Act I','GEIST'))
      :heading('Blender · 3DCoat',pick('3D Modeling Portfolio','三维建模作品集'))
    const galleryLink=geist
      ?`<a href="#games">← ${pick('All games','全部游戏')}</a>`
      :link(github+'/3DModelingPortfolio',pick('View on GitHub','在 GitHub 查看'))
    return galleryTitle+
      `<div class="gallery">
        <a class="full-art" target="_blank" rel="noopener" title="${pick('Open full resolution','打开原图')}"><img width="1920" height="800" alt=""></a>
        <div class="thumbs">${thumbs}</div>
        <div class="art-controls">
          <div>${galleryLink}</div>
          <button data-slide="-1" aria-label="${pick('Previous image','上一张')}">‹</button>
          <output></output>
          <button data-slide="1" aria-label="${pick('Next image','下一张')}">›</button>
        </div>
      </div>`
  }
  if(key==='games')return heading(pick('Game design & development','游戏设计与开发'),pick('My games','我的游戏作品'))+
    games.map(row).join('')+link(github+'/TianyuZhang0704.github.io',pick('Portfolio on GitHub','个人网站源码'))
  if(key==='research')return `<h1 id="title">${label('research')}</h1>`+
    link(scholar,'Google Scholar')+link(cv,pick('CV','简历'))+link('profile.html#-publications',pick('Full citations','论文与作者'))+
    papers.map(row).join('')+link(focusAward,pick('FocusAdapt award','FocusAdapt 获奖报道'))
  if(key==='about')return `<img class="portrait" src="images/headshot.jpg" alt="">`+
    heading('Rochester, NY','Tianyu Zhang')+
    `<p>${pick('I’m a master’s student in computer science at the University of Rochester. I work on human-computer interaction in AR and VR. Before Rochester, I studied computer science at the University of Toronto, focusing on AI and game design.','我在罗切斯特大学攻读计算机科学硕士学位，研究增强现实和虚拟现实中的人机交互。此前我在多伦多大学学习计算机科学，方向是人工智能与游戏设计。')}</p>
    <p>${pick('Outside the lab, I make games, draw, play bass and spend time in the racing seat. The two monitors in this room open my game projects and research.','在实验室之外，我做游戏、画画、弹贝斯，也玩模拟赛车。房间里的两台显示器分别通往我的游戏作品和科研项目。')}</p>`+
    link('mailto:tianyu.zhang@rochester.edu','tianyu.zhang@rochester.edu')+link(github,'GitHub')+link('https://www.linkedin.com/in/tianyu-zhang-869b621bb/','LinkedIn')+link(cv,pick('CV','简历'))+link('profile.html',pick('Academic profile','学术主页'))+link(github+'/ArtPorfolio',pick('Art portfolio','绘画作品'))
  const [category,zhCategory,en,zh]=collection[key]
  let extras=''
  if(showRecording){
    const muse=key==='muse'
    const title=muse?'Time Is Running Out':pick('Live performance','乐队现场')
    const src=muse
      ?`https://www.youtube-nocookie.com/embed/${museVideo}?autoplay=1&amp;playsinline=1`
      :`${recording}/preview?autoplay=1&amp;t=${startTime}`
    const external=muse
      ?link('https://www.youtube.com/watch?v='+museVideo,pick('Watch on YouTube','在 YouTube 观看'))
      :link(recording+'/view?t='+startTime,pick('Open in Google Drive','在 Google Drive 打开'))
    return heading(pick('Music','音乐')+' · '+(muse?'Muse':label(key)),title)+
      `<iframe class="recording" title="${title}" src="${src}" referrerpolicy="strict-origin-when-cross-origin"
        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"></iframe>
      <div class="music-actions">
        <button data-music="inspect">${muse?pick('View poster','查看海报'):pick('Explore instrument','查看乐器')}</button>
        ${external}
      </div>`
  }
  if(key==='muse')extras='<button class="watch" data-music="recording">▶ Time Is Running Out</button>'
  if(key==='bass'||key==='piano'){
    const notes=key==='bass'?['E1','A1','D2','G2']:['C4','D4','E4','F4','G4','A4','B4','C5']
    extras=`<div class="notes">${notes.map(n=>`<button data-note="${n}">${n}</button>`).join('')}</div>
      <button class="watch" data-music="recording">▶ ${pick('Watch live performance','观看乐队现场')}</button>`
  }
  if(key==='figure')extras=link('images/ubisoft_design.png',pick('See the design board','查看设计稿'))
  return heading(pick(category,zhCategory),label(key))+
    `<div id="display"><button data-step="-1" aria-label="${label('previous')}">‹</button><button data-step="1" aria-label="${label('next')}">›</button></div>
    <p>${pick(en,zh)}</p>`+extras
}
