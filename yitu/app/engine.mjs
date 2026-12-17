import {groups,jobs,job,talents,skills,majors} from './jobs.mjs'
import {story} from './story.mjs'
export const cash=n=>Math.abs(n)>=10000?(n/10000).toFixed(1).replace(/\.0$/,'')+'万':n.toLocaleString('zh-CN')
export const clamp=n=>Math.min(100,Math.max(0,n))
export const pick=()=>talents.map((_,i)=>i).map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).slice(0,10).map(t=>t[1])
export const defaultSetup=()=>({school:0,major:0,family:1,stats:[20,20,20,20,20],draw:pick(),cards:[],avatar:0,name:''})
const post=(s,who,text)=>s.posts.unshift({who,text,age:s.age})
export function start(u){
 const s={...structuredClone(u),name:u.name.trim()||'小医',seed:Math.random(),age:18,wallet:[800,3000,3000,12000][u.family],energy:78,role:null,flags:[],history:[],moves:[],love:'单身',raises:0,ease:false,badges:[],posts:[],phase:'play',future:[],note:'',hours:0,salary:0,portfolio:[],fame:0}
 s.stats[[4,0,1,2][s.school]]+=5
 if(u.family<3)s.stats[[4,3,0][u.family]]+=[8,4,4][u.family]
 for(const i of s.cards){const [,,k,v,k2,v2]=talents[i]
 if(k<5)s.stats[k]+=v
 if(k===5)s.wallet+=v
 if(k===8)s.energy=100
 if(k2!==undefined)s.stats[k2]+=v2}
 post(s,0,'六个人，十一只箱子，一个插座。宿舍长选好了吗？')
 return s
}
export function gate(s,j){
 const [,one,two]=groups[j.g]
 const work=[['评测','上线','题库'],['研究'],['器械'],['发片','夜课'],['深造','白纸'],['研究'],['题库'],['面试'],['夜课'],['团购','发片','上线']][j.g]
 const fit=work.some(k=>s.flags.includes(k))?12:0
 const fit2=s.flags.includes('作品')?4:0
 const score=s.stats[one]+s.stats[two]+fit+fit2
 let why=''
 if(j.g===4){
 if(s.major>2||s.major===1&&j.id!==44||s.major===2&&j.id!==43)why='本局专业不匹配'
 else if(s.age>23&&job(s.role)?.g!==4)why='需在毕业时进入临床路线'
 }
 if(!why&&score<j.level)why='还差 '+(j.level-score)+' 点'
 return {why,ok:!why,score,rule:skills[one]+'＋'+skills[two]+' '+score+' / '+j.level+(fit+fit2?'（含经历加成 '+(fit+fit2)+'）':'')}
}
export const offers=s=>jobs.filter(j=>gate(s,j).ok)
export const jobName=s=>s.role===null?majors[s.major]+'在读':(job(s.role).g===4&&s.age<26?'临床培训 · ':'')+job(s.role).name
export function wage(s){
 const j=job(s.role)
 if(!j)return
 let tenure=s.age-s.moves.at(-1).age
 const training=j.g===4&&s.age<26
 const n=s.stats[groups[j.g][1]]
 const val=training?42+tenure*5:(j.pay+Math.min(20,tenure)*4+s.raises*7+Math.round(n*.11))*(s.ease?.84:1)
 const noise=j.g===9?Math.round(Math.sin((s.age+s.seed)*37)*25):0
 s.salary=Math.max(2500,Math.round(val+noise)*100)
 s.hours=j.hours+(s.flags.includes('管理')?4:0)-(s.ease?7:0)
}
const award=(s,id)=>{if(!s.badges.includes(id))s.badges.push(id)}
export function employ(old,id){
 const s=structuredClone(old)
 if(id!==s.role){
  let j=job(id)
  if(!j||!gate(s,j).ok)throw Error('unavailable')
  if(s.role!==null){s.wallet-=2200;s.raises=Math.floor(s.raises/2);if(s.cards.includes(13))s.stats[3]=clamp(s.stats[3]+5);award(s,4)}
  s.role=id;s.moves.push({age:s.age,id})
  if(j.g===0&&s.flags.includes('评测'))award(s,1)
  if(j.id===97)award(s,2)
  if(j.g===4&&s.flags.includes('绣名'))award(s,3)
  if(s.moves.length>=3)award(s,8)
  post(s,3,(s.moves.length===1?'第一张工牌。':'换了张工牌。')+jobName(s)+'，请多关照。')
 }
 s.phase='play';wage(s)
 return s
}
export const badges=[
 ['寝室长','从六件白大褂开始谈生意。'],['这句话不对','寒假挑过模型的错，后来入职医疗 AI。'],['楼上还有三份','在医院旁开夜班食堂，学弟叫你加个蛋。'],['线头还在','给白大褂绣了名字，毕业后继续临床。'],
 ['另起一行','在职场换过一张工牌。'],['两双筷子','从赴约走到了领证。'],['准点开球','四年前的球约，如期兑现。'],['把话筒递回去','拍了第一条视频，也开了一场分享会。'],['三张工牌','三次职业选择，三个不同的岗位。'],['余量充足','35 岁时还有 85 点精力。'],['周五有约','给家里换了冰箱，后来把时间留给生活。'],['第二次毕业','完成两次平行人生。']
]
export function act(old,i){
 const s=structuredClone(old),a=s.age,o=story(s).choices[i]
 const oldBadges=s.badges.length,change=[]
 s.flags.push(o.flag)
 for(const [k,v] of Object.entries(o.boost)){
 const diff=clamp(s.stats[k]+v)-s.stats[k];s.stats[k]+=diff
 if(diff)change.push(skills[k]+' +'+diff)}
 s.energy=clamp(s.energy+o.energy)
 s.wallet+=o.cash
 if(o.effect==='raise')s.raises++
 if(o.effect==='ease')s.ease=true
 if(o.effect==='date')s.love='恋爱中'
 if(o.effect==='marry'){s.love='已婚';award(s,5)}
 if(o.effect==='split')s.love='单身'
 if(o.flag==='团购')award(s,0)
 if(o.flag==='分享'&&s.flags.includes('发片'))award(s,7)
 if(o.flag==='生活'&&s.flags.includes('冰箱'))award(s,10)
 if(a===35&&s.energy>=85)award(s,9)
 if(s.love!==old.love)change.push(s.love)
 if(s.raises!==old.raises)change.push('职业成长 +1')
 if(s.energy!==old.energy)change.push('精力 '+(s.energy>old.energy?'+':'')+(s.energy-old.energy))
 if(s.wallet!==old.wallet)change.push((o.cash>0?'+':'−')+'¥'+cash(Math.abs(o.cash)))
 s.history.push({a,line:o.line,res:o.res,change,won:s.badges.slice(oldBadges)})
 s.phase='result'
 if([18,20,23,26,28,32,35].includes(a))post(s,3,o.line+'。'+o.res)
 wage(s);return s
}
const messages=[
 '刚发现我的白大褂上写的是隔壁班同学的名字。','解剖过了！本人宣布今晚这顿扎啤清汤锅由我请客。','寒假跟了一周项目，学到最贵的一课是出门要带充电宝。','第一次做产品，用户是我妈，差评也是她给的。','家里问我考哪，我说考个能寄快递的地方。','散伙饭上说好不哭，后来我们点了两次纸巾。','下夜班买到的包子，烫得两只手来回倒。','今天在高铁上被喊醒，小哥说哥你坐过站了。','爸妈终于会用我做的小程序了。每周日准时给我报错。','带的第一个实习生，刚刚喊我老师。','本月出差十六天，家里的猫看我像看贼。','我爸学会截图了。现在每篇采访都要单独截给我。','今天有个患者认出了我，说十年前在操场见过。','第一回自己谈完一个项目。午饭吃到一半手还在抖。','招了个新人，和我当年一样，开口先说自己什么都不会。','换到离家十分钟的地方。午休回家晒了床被子。','今天回母校，那家炸串店还认得我。','我建了个群叫“有空聚聚”。改到第四个日期，终于全员到齐。'
]
export function advance(old){
 const s=structuredClone(old)
 if(s.age===35)return finish(s)
 s.age++;s.phase=[23,27,32].includes(s.age)?'jobs':'play'
 s.note=''; const a=s.age,f=s.flags
 const n=(line)=>s.note+=(s.note?' ':'')+line
 if(s.role!==null){
  const saving=Math.round(s.salary*(s.love==='已婚'?3.6:3.1)) // disposable balance after annual expenses
  s.wallet+=saving
  s.energy=clamp(s.energy+46-s.hours)
  const p=groups[job(s.role).g][1];s.stats[p]=clamp(s.stats[p]+2)
 }
 if(s.cards.includes(6))s.energy=clamp(s.energy+3)
 if(s.cards.includes(11))s.wallet+=1200
 if(a===20&&f.includes('隔壁')){n('大一加的群还在。学长帮你改完了第一份简历。技术 +4');s.stats[2]=clamp(s.stats[2]+4)}
 if(a===22&&f.includes('夜课')){n('听过你讲题的同学，拉你去做了次分享。表达 +5');s.stats[3]=clamp(s.stats[3]+5)}
 if(a===23)n(f.includes('研究')?'大三整理的文件夹成了研究岗位的敲门砖。临床研究 +12':f.includes('器械')?'师兄把你写的货梯路线发给了经理。医疗器械 +12':'你标过的错误样本成了面试作品。医疗 AI +12')
 if(a===25&&f.includes('球约')){s.energy=clamp(s.energy+12);award(s,6);n('老周真把球带来了。精力 +12，解锁「准点开球」。')}
 if(a===26&&job(s.role).g===4)n('走完游戏里的临床培训阶段，你开始独立承担更多工作。')
 if(a===28&&f.includes('带教')){s.raises++;n('你带过的新人推荐了你。职业成长 +1')}
 if(a===30&&f.includes('发片')){s.wallet+=3600;n('旧视频被翻出来了。你接到一次付费访谈，结余 +3,600 元。')}
 if(a===32&&f.includes('工具')){s.energy=clamp(s.energy+10);n('五年前学的工具省下了重复劳动。精力 +10')}
 if(a===34&&f.includes('回信')){s.energy=clamp(s.energy+8);n('那位学妹找到工作了，发来一张工牌照片。精力 +8')}
 if(s.energy<20){s.energy+=28;s.wallet-=2300;n('累到忘了今天周几。你请假休整，花去 2,300 元，精力 +28。')}
 if(s.wallet<0){s.energy=clamp(s.energy-6);s.wallet+=1800;n('临时接了份兼职补缺口，结余 +1,800 元，精力 −6。')}
 wage(s)
 post(s,(a-18)%3,messages[a-18])
 return s
}
export const pals=['老周','阿盛','许宁']
export function peers(s){
 const a=s.age,y=Math.max(a-23,0),v=Math.round(s.seed*9)
 return [
 [pals[0],a<23?'准备考研':a<26?'临床培训':a<33?'住院医生':'内科医生',a<23?0:a<26?4200:(93+v+y*5)*100,a<23?0:54,Math.max(35,80-2*y)],
 [pals[1],a<23?'跟师兄跑医院':a<31?'器械销售代表':'区域经理',a<23?0:(86+v+y*8+(a%3)*12)*100,a<23?0:51,Math.max(30,70-y)],
 [pals[2],a<23?'校媒编辑':a<29?'医学编辑':'独立医学创作者',a<23?0:(66+v+y*4+(a%4)*7)*100,a<23?0:39,Math.min(100,74+v)]]
}
function finish(s){
 s.phase='end'
 const path=s.flags.at(-1),i=['事业','生活','探索'].indexOf(path),j=job(s.role)
 s.title=j.id===97?'夜班食堂的灯':s.moves.length>2?'三张工牌，一件白大褂':i===1?'周五一定回家':i===2?'永远有下一页':['让医生少点一次鼠标','被写进致谢的人','背着设备跑过的城','把医学讲给家里人听','白大褂上多了一支笔','从一条证据开始','藏在小字里的保障','两种语言，一张病历','巷口的健康课堂','给自己发工资'][j.g]
 const echoes=['你路过一家医院，听见年轻医生抱怨一个按钮太难找。第二天，你又去坐了半天门诊。','新人翻出你当年整理的项目表。文件名居然还是「最终版_真的最终版」。','师弟发来一张货梯照片。你一眼认出是当年跑过的第三家医院。','一位年轻人说，小时候听不懂爸妈的病历，是你讲的那一期帮了他。','一位当年的实习生回来带教，开口第一句和你一模一样。','你带的新人上台讲研究进展。你坐在最后一排，发现自己忘了拍照。','当年你改过的那句条款，如今成了新人培训时的例子。','一封跨过六个时区的感谢信，最后一句是刚学的中文。','当年只来了两个人的那场讲座，今天要临时加二十张凳子。','接到第一单的那条街拆了。第一位客户还在你的置顶里。']
 s.future=[
 [40,['你把「'+j.task+'」做成了新人第一课。','每个周五，你把手机调成静音，去买两条鱼。','你回学校旁听。点名时，老师以为你是来听课的家长。'][i]],
 [45,s.love==='已婚'?'两个人去补拍一张结婚照。摄影师说，你们笑得很像。':s.love==='恋爱中'?'你们搬了第四次家，那张一起吃饭的小桌子还在。':'你有了自己的小书房，每周三晚上，老朋友们来这儿吃面。'],
 [50,j.id===97?'医院改了大门的位置。下夜班的人多绕了两百米，照旧来吃面。':echoes[j.g]],
 [55,s.flags.includes('分享')||s.flags.includes('回信')?'当年的学妹约你做客。她说，这回换我来回答他们的问题。':messages[17]+'六个人的合照，还是一个人闭眼。'],
 [60,s.flags.includes('冰箱')?'搬家拆下旧冰箱，背后掉出一张磁贴。是你当年第一次给家里换冰箱时送的。':'退休聚会，你没讲成绩，讲了十八岁校门口的那件白大褂。'],
 [65,s.flags.includes('绣名')?'你把旧白大褂交给裁缝。她问名字要拆吗？你说，留着吧。':'新生问你，学医是不是只有一条路。你想了想，搬了两把椅子。']
 ]
 return s
}
