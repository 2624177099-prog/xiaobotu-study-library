import React,{useState,useEffect,useRef} from 'react'
import {Download,Mail,GitFork,SkipForward,Send,RotateCcw} from 'lucide-react'
import {cash,jobName} from './engine.mjs'
import {job} from './jobs.mjs'
import {Scene} from './art'
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function download(url,name){
 const el=document.createElement('a');el.href=url;el.download=name;document.body.append(el);el.click();el.remove()
}
function exportText(a,b,year){
 const blob=new Blob(['写给 '+year+' 年的自己\n\n'+a+'\n\n留给学弟学妹\n\n'+b+'\n\n—— 医途重开 · 不止临床'],{type:'text/plain;charset=utf-8'})
 const url=URL.createObjectURL(blob);download(url,'写给'+year+'年的自己.txt');setTimeout(()=>URL.revokeObjectURL(url),8000)
}
function Inbox(){
 const [show,toggle]=useState(false)
 const saved=[]
 if(show)try{
 for(let n=0;n<localStorage.length;n++){
 const key=localStorage.key(n)
 if(key?.startsWith('yitu-letters-')){
 const v=get(key,null)
 if(v)saved.push(v)
 }}
 }catch{}
 return <div className="inbox"><button className="textbtn" onClick={()=>toggle(!show)}><Mail size={16}/>{show?'合上本机信箱':'查看本机信箱'}</button>
 {show&&(saved.length?saved.map((v,i)=><article key={i} className="letter"><b>写给 {v.year} 年的自己</b><p>{v.a||'未填写'}</p><b>给学弟学妹</b><p>{v.b||'未填写'}</p><button className="textbtn" onClick={()=>exportText(v.a,v.b,v.year)}>下载这两封信</button></article>):<p>完成一局并保存后，可以在这里重读两封信。</p>)}</div>
}
export function Wall({prefill=''}) {
 const [t,edit]=useState(prefill),[msg,set]=useState('')
 return <div><Inbox/><h3>给学弟学妹</h3><p>本机版仅在本机保存，不会公开。</p><textarea maxLength={140} value={t} onChange={e=>edit(e.target.value)}/><button className="primary" disabled={!t.trim()} onClick={()=>set(put('yitu-letters-'+Date.now(),{year:new Date().getFullYear()+10,a:'',b:t})?'已存入本机信箱':'无法保存，请复制文字')}>存到本机</button>{msg}</div>
}
export function Compare({paths}){
 if(paths.length<2)return <p>再走一条路，就能看见两次毕业的区别。</p>
 const [a,b]=paths, diff=a.history.find((m,i)=>m.line!==b.history[i].line)
 const rows=[['第一张工牌',t=>job(t.moves[0].id).name],['35 岁的我',jobName],['月薪',t=>'¥'+cash(t.salary)],['每周工作',t=>t.hours+' 小时'],['结余',t=>'¥'+cash(t.wallet)],['精力',t=>t.energy+' / 100'],['感情',t=>t.love],['最后的重心',t=>t.flags.at(-1)]]
 const first=[23,27,32].find(age=>a.moves.find(m=>m.age===age)?.id!==b.moves.find(m=>m.age===age)?.id)
 const when=Math.min(diff?.a||99,first||99)
 return <><p>同一个 23 岁，两份答卷。数据取自两次 35 岁的存档。</p>
 <div className="compare"><b/><strong>上一次</strong><strong>这一次</strong>{rows.map(([l,fn])=><React.Fragment key={l}><span>{l}</span><b>{fn(a)}</b><b>{fn(b)}</b></React.Fragment>)}</div>
 {when<99?<aside>两条路最早在 {when} 岁分开。{first===when?'那年，你对工作做了不同决定。':'那次你选了「'+diff.line+'」，这次你选了「'+b.history[when-18].line+'」。'}</aside>:<aside>同一条路，你认真走了两遍。</aside>}
 <p>{a.future.at(-1)[1]}</p><p>{b.future.at(-1)[1]}</p></>
}
async function poster(s){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1440
 const ctx=canvas.getContext('2d'),image=new Image();image.src='./campus.webp';await image.decode()
 const draw=(str,x,y,size,color='#15384a',weight=800,max=940)=>{
 ctx.font=weight+' '+size+'px "PingFang SC","Microsoft YaHei",sans-serif';ctx.fillStyle=color;ctx.fillText(str,x,y,max)}
 ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,1080,1440);ctx.imageSmoothingEnabled=false
 ctx.drawImage(image,0,0,image.width,image.height*.86,0,0,1080,576)
 draw('不止临床   /   医途重开',54,78,36)
 draw('我的第二人生',54,174,72)
 draw(s.title,64,704,80)
 draw('18 岁进医学院，23 岁成为'+(job(s.moves[0].id).g===4?'临床培训学员':job(s.moves[0].id).name),66,783,40,'#466579',500)
 draw('35 岁  ·  '+jobName(s),66,865,54,'#007b69')
 ctx.fillStyle='#e2f4ed';ctx.fillRect(60,918,960,155)
 ;['每周工作','精力','模拟结余'].forEach((x,i)=>{draw(x,96+i*308,973,32,'#466579');draw([s.hours+' 小时',s.energy+' / 100','¥'+cash(s.wallet)][i],96+i*308,1034,47)})
 const end='65 岁，'+s.future[5][1]
 const chars=[...end]
 let line='',y=1166;ctx.font='500 40px sans-serif'
 for(const char of chars){if(ctx.measureText(line+char).width>930){draw(line,66,y,40,'#15384a',500);line='';y+=60}line+=char}
 draw(line,66,y,40,'#15384a',500)
 draw('小博土  ·  AI 辅助创作  /  虚构游戏结局',64,1380,30,'#577080',500)
 return canvas.toDataURL('image/png')
}
export function Ending({s,paths,open,fork}){
 const key='yitu-letters-'+s.seed
 const existing=get(key,{}),year=existing.year||new Date().getFullYear()+10
 const [a,A]=useState(existing.a||''),[b,B]=useState(existing.b||''),[msg,say]=useState(''),[wall,show]=useState(false),[image,img]=useState(''),[wait,start]=useState(false),[count,set]=useState(1)
 useEffect(()=>{if(count>=6)return;const t=setTimeout(()=>set(count+1),1100);return()=>clearTimeout(t)},[count])
 async function make(){start(true);try{img(await poster(s))}catch{img('error')}start(false)}
 return <div className="pop">
 <article className="panel story"><Scene n={3}><span>人生回放 · {s.future[count-1][0]} 岁</span></Scene><div className="copy">
 <div className="between"><div className="eyebrow">你的结局</div>{count<6&&<button className="textbtn" onClick={()=>set(6)}><SkipForward size={16}/>直接到 65 岁</button>}</div>
 <h2>{s.title}</h2><p>{s.moves.map(x=>x.age+' 岁 · '+job(x.id).name).join('　/　')}</p>
 <div className="tags"><b>35 岁结余 ¥{cash(s.wallet)}</b><b>每周 {s.hours}h</b><b>精力 {s.energy}</b><b>{s.love}</b></div>
 {s.future.slice(0,count).map(([age,text])=><div key={age} className="moment pop"><b>{age} 岁</b><p>{text}</p></div>)}
 {count===6&&<><div className="actions"><button onClick={()=>open('feed')}>室友对照</button><button onClick={()=>open('log')}>人生手记</button><button onClick={()=>open('honor')}>成就簿</button></div>
 <button className="primary" disabled={wait} onClick={make}><Download size={19}/>{wait?'绘制中…':'生成结局海报'}</button>
 {image==='error'?<p>图片暂未加载成功，请重试。</p>:image&&<><img className="poster" src={image} alt="我的人生结局海报，可长按保存"/><button className="textbtn" onClick={()=>download(image,'医途重开-人生结局.png')}>下载 PNG · 手机也可长按图片保存</button></>}</>}
 </div></article>
 {count===6&&<>
 <div className="panel"><div className="eyebrow">毕业后的两封信</div><h2>留两句话，再合上这本书</h2>
 <label>给十年后，{year} 年的自己<textarea maxLength={500} value={a} onChange={e=>{A(e.target.value);say('')}} placeholder="现在困扰我的那件事，后来怎么样了？"/></label>
 <label>给学弟学妹<textarea maxLength={140} value={b} onChange={e=>{B(e.target.value);show(false);say('')}} placeholder="如果你也想过学医以后换条路……"/></label>
 <p className="muted">两封信只存当前浏览器，不会自动寄送。清除缓存前请下载。海报不含信件内容。</p>
 <div className="actions"><button disabled={!a.trim()&&!b.trim()} onClick={()=>say(put(key,{a,b,year})?'信已保存在本机。':'未能存储，请下载信件。')}><Mail size={17}/>保存到本机</button><button disabled={!a.trim()&&!b.trim()} onClick={()=>exportText(a,b,year)}><Download size={17}/>下载两封信</button></div><small role="status">{msg}</small>
 <button className="sub" onClick={()=>show(!wall)}>{wall?'收起信箱':'打开本机信箱'}</button>
 {wall&&<Wall prefill={b}/>}</div>
 <div className="panel"><div className="eyebrow">平行人生</div><h2>那年如果没选这份工作呢？</h2>
 {paths.length>1&&<button className="sub" onClick={()=>open('compare')}>对比这两次人生</button>}
 <button className="primary" onClick={()=>open('branch')}><GitFork size={19}/>回到 23 岁，换条路走</button><button className="textbtn center" onClick={()=>open('reset')}><RotateCcw size={16}/>从 18 岁重新开始</button></div>
 </>}
 </div>
}
