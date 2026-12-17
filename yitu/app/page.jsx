'use client'
import React, {useState,useEffect} from 'react'
import {BookOpen,Trophy,Mail,Volume2,VolumeX,CircleHelp,RotateCcw,BookMarked,X,Check,House,Shuffle,Minus,Plus,UsersRound,NotebookTabs,Heart,LockKeyhole,Star,Search,ChevronDown} from 'lucide-react'
import {Logo,Face,Glint,Scene,Heart as HeartArt} from './art'
import {jobs,job,schools,majors,families,skills,talents,groups} from './jobs.mjs'
import {act,advance,employ,start,badges,cash,gate,jobName,peers,offers,pick,defaultSetup} from './engine.mjs'
import {story} from './story.mjs'
import {Ending,Wall,Compare} from './social'
const KEY='yitu-save-3'
const empty={screen:'home',run:null,setup:null,paths:[],branch:null,found:[],visited:[],sound:true}
const r=n=>Math.floor(Math.random()*n)
let context
function tone(enabled,win=false){
 if(!enabled)return
 try{
 context??=new (window.AudioContext||window.webkitAudioContext)()
 context.resume()
 ;(win?[523,659,784,1047]:[659,880]).forEach((hz,i)=>{
 const t=context.currentTime+i*(win?.095:.045),osc=context.createOscillator(),v=context.createGain()
 osc.type='sine';osc.frequency.value=hz
 v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.0001,t+.17);osc.connect(v);v.connect(context.destination);osc.start(t);osc.stop(t+.18)
 })
 }catch{}
}
const menus={atlas:'职业图鉴',honor:'成就簿',wall:'信箱',about:'玩法说明',feed:'寝室朋友圈',log:'人生手记',reset:'开始新人生',stats:'我的档案',compare:'平行人生',branch:'回到 23 岁'}
export default function Game(){
 const [data,set]=useState(empty),[modal,open]=useState(''),[ready,boot]=useState(false),[lost,warn]=useState(false)
 const {screen,setup:u,run:s,paths,branch,sound}=data
 const change=p=>set(t=>({...t,...p}))
 useEffect(()=>{try{const raw=localStorage.getItem(KEY);if(raw)set({...empty,...JSON.parse(raw)})}catch{warn(true)}boot(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify(data))}catch{warn(true)}},[data,ready])
 useEffect(()=>{window.scrollTo(0,0)},[screen,s?.phase,s?.age])
 useEffect(()=>{if(modal){document.body.style.overflow='hidden';const h=e=>{if(e.key==='Escape')open('')};window.addEventListener('keydown',h);return()=>{document.body.style.overflow='';window.removeEventListener('keydown',h)}}},[modal])
 const init=()=>{open('');change({screen:'build',setup:defaultSetup()})}
 const resume=s?.phase==='end'?'查看结局':s?'继续人生':'开启新人生'
 const next=t=>{
 const more={}
 if(t.age===23&&t.phase==='jobs'&&!branch)more.branch=structuredClone(t)
 if(t.phase==='end'){
 if(paths.length)t.badges.push(11)
 more.paths=[...paths.slice(-1),t];tone(sound,true)
 }
 change({...more,screen:'game',run:t,found:[...new Set([...data.found,...t.badges])],visited:[...new Set([...data.visited,...t.moves.map(m=>m.id)])]})
 }
 const update=patch=>change({setup:{...u,...patch}})
 const go=()=>{change({screen:'game',run:start(u),paths:[],branch:null,setup:null});tone(sound,true)}
 const fork=()=>{open('');change({run:structuredClone(branch),screen:'game'})}
 const home=screen==='home'
 const audio=<button className="icon" aria-label={sound?'关闭音效':'开启音效'} title={sound?'关闭音效':'开启音效'} onClick={()=>change({sound:!sound})}>{sound?<Volume2/>:<VolumeX/>}</button>
 return <main onClick={e=>{if(e.target.closest('button')&&!e.target.closest('.silent'))tone(sound)}} className={home?'home':'inside'}>
 {lost&&<div role="alert" className="notice">浏览器未允许存档，请在关闭前保存海报和信件。</div>}
 {home?<section className="cover">
 <div className="campus"/><div className="ground"/>
 <div className="particles" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{left:(i*37)%100+'%',animationDelay:-1*(i*17%23)+'s',animationDuration:12+i%6*3+'s'}}/>)}</div>
 <div className="topbar">
 <div className="brand"><HeartArt/>不止临床</div>
 <div className="row">{audio}<button aria-label="玩法说明" className="icon" onClick={()=>open('about')}><CircleHelp/></button></div>
 </div>
 <div className="wordmark"><div className="heroLogo"><Glint/><Logo/><Glint/></div><div className="subtitle">医学生转行模拟器</div></div>
 <div className="console">
 {s&&<button className="again" onClick={()=>open('reset')}><RotateCcw size={16}/>新开一局</button>}
 <button className="play" onClick={()=>s?change({screen:'game'}):init()}><svg width="20" height="24" viewBox="0 0 8 10" shapeRendering="crispEdges"><path fill="currentColor" d="M0 0h2v1h1v1h2v1h1v1h2v2H6v1H5v1H3v1H2v1H0z"/></svg>{resume}</button>
 <div className="dock">{[[BookOpen,'图鉴','atlas'],[Trophy,'成就','honor'],[Mail,'信箱','wall']].map(([I,l,k])=><button key={k} onClick={()=>open(k)}><I/>{l}</button>)}</div>
 </div><div className="credit">小博土 出品</div>
 </section>:<>
 <header className="apphead"><div className="bar"><button className="icon" aria-label="回到首页" onClick={()=>change({screen:'home'})}><House/></button><b><HeartArt/>医途重开</b><div className="row">{audio}<button aria-label="职业图鉴" className="icon" onClick={()=>open('atlas')}><BookOpen/></button></div></div></header>
 <div className="shell">
 {screen==='build'&&<Setup u={u} update={update} advance={()=>change({screen:'talents'})}/>}
 {screen==='talents'&&<Draw u={u} update={update} go={go} back={()=>change({screen:'build'})}/>}
 {screen==='game'&&s&&(s.phase==='end'?<Ending key={paths.length} s={s} paths={paths} open={open} fork={fork} init={init}/>:<>
 <div className="progress"><span style={{width:(s.age-17)/18*100+'%'}}/></div>
 <Status s={s} open={open}/>
 {s.phase==='jobs'?<div className="panel pop"><h2>{s.age===23?'毕业了，第一张工牌':'这张工牌，还戴吗？'}</h2>
 {s.note&&<aside>{s.note}</aside>}
 {s.role!==null?<><p>留任保留积累。换岗花费 2,200 元，职业成长保留一半。</p><button className="primary" onClick={()=>next(employ(s,s.role))}>留在原岗 · {job(s.role).name}</button></>:<p>选一个方向，看看这份工作每天在做什么。现在能进 {offers(s).length} 个岗位。</p>}
 <Atlas s={s} take={id=>next(employ(s,id))} visited={data.visited}/></div>
 :<Turn s={s} next={next}/>}
 <div className="actions">{[[UsersRound,'室友动态','feed'],[NotebookTabs,'手记','log'],[Trophy,'成就','honor']].map(([I,label,k])=><button key={k} onClick={()=>open(k)}><I size={18}/>{label}</button>)}</div>
 </>)}
 <p className="foot">小博土 · 不止临床　/　虚构人生模拟</p></div></>}
 {modal&&<div className="veil" onClick={e=>{if(e.target===e.currentTarget)open('')}}><section role="dialog" aria-label={menus[modal]} aria-modal="true" className="sheet"><div className="sheetTop"><h2>{menus[modal]}</h2><button aria-label="关闭" className="icon" onClick={()=>open('')}><X/></button></div>
 <div className="sheetBody">
 {modal==='atlas'&&<Atlas s={s} visited={data.visited}/>}
 {modal==='honor'&&<Honors unlocked={data.found}/>}
 {modal==='wall'&&<Wall/>}
 {modal==='feed'&&<Feed s={s}/>}
 {modal==='about'&&<><Scene n={0}/><h3>如果能从 18 岁再来一次呢？</h3><p>分配 100 点能力，抽取 3 张天赋。每年做一次取舍，先前的经历会影响职业门槛，也会在几年后找上你。</p><p>23 岁选第一份工作，27 岁和 32 岁可以转行。35 岁选定生活重心，自动推演到 65 岁。结局可回到毕业那天走另一条路。</p><p>本机自动保存进度。给自己的信可下载留存。离线版的信件仅保存在本机。</p><aside>本游戏由小博土创作，AI 辅助制作。职业路径、年限、收入和费用都经过游戏化简化，不能用作执业资格、升学或求职依据。</aside></>}
 {modal==='stats'&&<Stats s={s}/>}
 {modal==='log'&&<Journal s={s}/>}
 {modal==='compare'&&<Compare paths={paths}/>}
 {modal==='reset'&&<><p>确认开局后会覆盖这局进度和平行人生，已获得的成就、图鉴和已保存的信件保留。</p><button className="primary" onClick={init}>重新设定人生</button></>}
 {modal==='branch'&&<><p>保留这次结局，带着同样的开局、天赋和大学经历，回到毕业选工作那天。可在下一次结局对比最近两条路。</p><button className="primary" onClick={fork}>再选一次</button></>}
 </div></section></div>}
 </main>
}
function Setup({u,update,advance}){
 const total=u.stats.reduce((a,b)=>a+b,0)
 const random=()=>{
 let stats=Array(5).fill(5);for(let k=0;k<15;k++){let q=r(5);while(stats[q]>=45)q=r(5);stats[q]+=5}
 update({family:r(4),school:r(4),avatar:r(4),major:r(majors.length),stats})}
 return <div className="panel pop build">
 <div className="between"><div><div className="eyebrow">开局设定　1 / 2</div><h2>十八岁，报到那天</h2></div><button onClick={random} className="textbtn"><Shuffle size={17}/>随机开局</button></div>
 <div className="profile"><button className="face" onClick={()=>update({avatar:(u.avatar+1)%4})} aria-label="更换头像"><Face n={u.avatar}/><RotateCcw size={13}/></button><label className="grow">你的名字<input maxLength={10} placeholder="小医" value={u.name} onChange={e=>update({name:e.target.value})}/></label></div>
 <div className="twocol">{[['院校','school',schools],['专业','major',majors],['家庭条件','family',families]].map(([l,key,arr],i)=><label key={key} className={i===2?'wide':''}>{l}<div className="select"><select value={u[key]} onChange={e=>update({[key]:+e.target.value})}>{arr.map((item,i)=><option value={i} key={i}>{Array.isArray(item)?item[0]:item}</option>)}</select><ChevronDown size={17}/></div></label>)}</div>
 <div className="tip">{schools[u.school][1]} · {families[u.family][1]}</div>
 <div className="between"><h3>初始能力</h3><strong className="green">剩余 {100-total} / 100</strong></div>
 {skills.map((l,i)=><div key={l} className="skill"><b>{l}</b><span><i style={{width:u.stats[i]*2+'%'}}/></span><button aria-label={'减少'+l} disabled={u.stats[i]===0} onClick={()=>update({stats:u.stats.map((n,k)=>i===k?n-5:n)})}><Minus/></button><strong>{u.stats[i]}</strong><button aria-label={'增加'+l} disabled={total===100||u.stats[i]===50} onClick={()=>update({stats:u.stats.map((n,k)=>i===k?n+5:n)})}><Plus/></button></div>)}
 <p className="muted">先减再加，每次移动 5 点。额外加成在入学时结算。</p>
 <button className="primary" onClick={advance} disabled={total!==100}>{total===100?'抽取天赋':'还有 '+(100-total)+' 点待分配'}</button>
 </div>
}
function Draw({u,update,back,go}){
 return <div className="panel pop"><div className="between"><div><div className="eyebrow">开局设定　2 / 2</div><h2>带上三张天赋</h2></div><button className="textbtn" onClick={()=>update({draw:pick(),cards:[]})}><Shuffle size={17}/>换一组</button></div>
 <div className="cards">{u.draw.map(i=>{
 const on=u.cards.includes(i)
 return <button key={i} className={on?'talent chosen':'talent'} aria-pressed={on} onClick={()=>update({cards:on?u.cards.filter(x=>x!==i):u.cards.length===3?[...u.cards.slice(1),i]:[...u.cards,i]})}><b>{talents[i][0]}</b>{on?<Check size={18}/>:<Star size={16}/>}<small>{talents[i][1]}</small></button>})}</div>
 <button className="primary" onClick={go} disabled={u.cards.length!==3}>入学报到　{u.cards.length} / 3</button>
 <button className="textbtn center" onClick={back}>修改初始条件</button></div>
}
function Status({s,open}){return <button className="status" onClick={()=>open('stats')}><Face n={s.avatar} size={42}/><div className="grow"><strong>{s.age} 岁 <span>· {jobName(s)}</span></strong><div className="row"><b>结余 ¥{cash(s.wallet)}</b><span className="row"><Heart size={14} fill="#f07870" stroke="none"/>精力 {s.energy}</span></div></div><BookMarked size={19}/></button>}
function Turn({s,next}){
 const o=story(s),past=s.history.at(-1),j=job(s.role),result=s.phase==='result'
 const n=s.age===35?3:s.age<23?[0,1,0,0,1][s.age-18]:[24,26,28,30,33,34].includes(s.age)?(s.age===26?0:3):[1,2,4].includes(j?.g)?1:2
 return <article className="panel story pop" key={s.age+'-'+s.phase}><Scene n={n}><span>{s.age<23?'在校时光':s.age===35?'人生路口':s.age<27?'职场初体验':s.age<32?'落脚与选择':'三十而立'}　·　{s.age} 岁</span></Scene><div className="copy">
 {result?<><div className="eyebrow">你选择了</div><h2>{past.line}</h2><p>{past.res}</p>
 <div className="tags">{past.change.map(x=><b key={x}>{x}</b>)}</div>
 {past.won.map(i=><aside key={i}>🏆 解锁成就　{badges[i][0]}</aside>)}
 <button className="primary" onClick={()=>next(advance(s))}>{s.age===35?'看看 65 岁的我':s.age===22?'毕业，选第一份工作':'继续到 '+(s.age+1)+' 岁'}</button></>:<>
 {s.note&&s.age!==23&&s.age!==27&&s.age!==32&&<aside>{s.note}</aside>}
 <h2>{o.title}</h2><p>{o.body}</p>
 {o.choices.map((c,i)=><button className="choice" key={i} onClick={()=>next(act(s,i))}><span>{'ABC'[i]}</span>{c.line}</button>)}
 </>}
 </div></article>
}
function Atlas({s,visited,take}){
 const [q,search]=useState(''),[g,setG]=useState(-1),[only,toggle]=useState(!!take)
 const priority=s&&take?(s.flags.includes('评测')?0:s.flags.includes('器械')?2:1):-1
 const rows=jobs.filter(j=>(g===-1||g===j.g)&&[j.name,j.task,groups[j.g][0]].some(t=>t.toLowerCase().includes(q.trim().toLowerCase()))&&(!only||gate(s,j).ok)).sort((x,y)=>Number(y.g===priority)-Number(x.g===priority))
 return <div className="atlas">
 <div className="search"><Search size={18}/><input aria-label="搜索职业" placeholder="搜索职业或工作内容" value={q} onChange={e=>search(e.target.value)}/></div>
 <div className="filters">{['全部',...groups.map(g=>g[0])].map((n,i)=><button key={n} className={g===i-1?'selected':''} onClick={()=>setG(i-1)}>{n}</button>)}</div>
 <div className="between"><small>显示 {rows.length} / 82　·　体验过 {visited.length} 种</small>{s&&<button aria-pressed={only} onClick={()=>toggle(!only)} className="textbtn">{only&&<Check size={15}/>}只看可选</button>}</div>
 {!take&&<p className="muted">本图鉴为独立游戏设定。数值和准入条件只用于模拟。</p>}
 {rows.length===0&&<aside>这个组合暂时没有结果。试试清空搜索或查看全部条件。</aside>}
 {rows.map(j=>{
 const info=s?gate(s,j):null,seen=visited.includes(j.id),current=s?.role===j.id
 return <article className="job" key={j.id}><div className="between"><strong>{j.name} {seen&&<Check size={16}/>}</strong><small>{take&&j.g===priority?'寒假经历匹配':groups[j.g][0]}</small></div><p>{j.task}</p>
 <small>{info?info.rule:skills[groups[j.g][1]]+'＋'+skills[groups[j.g][2]]+' ≥ '+j.level} · 每周约 {j.hours}h</small>
 {info?.why&&<div className="locked"><LockKeyhole size={14}/>{info.why}</div>}
 {take&&info.ok&&!current&&<button className="sub" onClick={()=>take(j.id)}>{j.g===4?'进入培训':'选择这份工作'} · {j.g===4?'培训期 4,200':('基础月薪 '+cash(j.pay*100))} 元</button>}
 {current&&<b className="green">当前职业</b>}
 </article>})}
 </div>
}
function Honors({unlocked}){return <><strong>已解锁 {unlocked.length} / {badges.length}</strong>{badges.map(([t,d],i)=>{
 const on=unlocked.includes(i)
 return <div className={'achievement '+(on?'lit':'')} key={t}>{on?<Trophy/>:<LockKeyhole/>}<div><b>{on?t:i==2||i==6?'隐藏彩蛋':t}</b><small>{on?d:['开学第一天，试试谈笔生意。','把寒假的经历变成职业。','医院附近有个饿着肚子的人。','一件有名字的白大褂。','换条路看看。','给两个人的日子一个纪念日。','四年前的约定。','从镜头到讲台。','抓住每次换工作的机会。','35 岁，也可以精力充沛。','记得家里的老物件。','同样的 23 岁，两种以后。'][i]}</small></div></div>
 })}</>}
function Stats({s}){return <><div className="profile"><Face n={s.avatar}/><div><h3>{s.name} · {s.age} 岁</h3><small>{schools[s.school][0]} · {majors[s.major]} · {s.love}</small></div></div><div className="tags">{s.cards.map(i=><b key={i}>{talents[i][0]}</b>)}</div>
 {skills.map((l,i)=><div key={l} className="skill"><b>{l}</b><span><i style={{width:s.stats[i]+'%'}}/></span>{s.stats[i]}</div>)}
 <h3>{jobName(s)}</h3><p>结余 ¥{cash(s.wallet)}　精力 {s.energy} / 100</p>{s.role!==null&&<p>模拟月薪 ¥{cash(s.salary)}　每周 {s.hours} 小时</p>}
 <aside>每年结余会扣除日常开销。工作时间越长，精力消耗越大。精力过低会自动花钱休整。</aside></>}
function Feed({s}){
 const list=peers(s)
 return <><div className="eyebrow">{s.age} 岁 · 同寝室，不同进度</div>
 {[...list,[s.name,jobName(s),s.salary,s.hours,s.energy]].map(([name,title,pay,h,health],i)=><div className="person" key={i}><Face n={i===3?s.avatar:(i+1)%4} size={38}/><div><b>{name} · {title}</b><small>{pay?'月薪 ¥'+cash(pay)+' · 每周 '+h+'h · ':''}精力 {health}</small></div></div>)}
 <h3>最近动态</h3>{s.posts.map((p,i)=><div className="post" key={i}><div className="between"><strong>{p.who===3?s.name:list[p.who][0]}</strong><small>{p.age} 岁</small></div><p>{p.text}</p></div>)}</>
}
function Journal({s}){return <>{!s.history.length&&<p>从第一个决定开始，这里会记下你的选择。</p>}{[...s.history].reverse().map(m=><article key={m.a} className="journal"><div className="eyebrow">{m.a} 岁</div><strong>{m.line}</strong><p>{m.res}</p></article>)}</>}
