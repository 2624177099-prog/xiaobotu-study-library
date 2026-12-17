import {start,gate,act,advance,employ,offers,defaultSetup} from '../app/engine.mjs'
import {story} from '../app/story.mjs'
import {jobs,groups} from '../app/jobs.mjs'
import assert from 'node:assert/strict'
assert.equal(jobs.length,82)
assert.equal(new Set(jobs.map(j=>j.id)).size,82)
assert.equal(new Set(jobs.map(j=>j.name)).size,82)
const get=(n)=>Math.floor(Math.random()*n)
const next=(s,i)=>advance(act(s,i))
const roles=new Set(),choices=new Set(),unlocks=new Set()
for(let i=0;i<700;i++){
 const u=defaultSetup()
 u.school=get(4);u.major=get(7);u.family=get(4)
 u.stats=[0,0,0,0,0]
 for(let k=0;k<20;k++){let n=get(5);while(u.stats[n]===50)n=get(5);u.stats[n]+=5}
 u.cards=u.draw.slice(0,3)
 let s=start(u)
 while(s.phase!=='end'){
  assert.ok(s.age<=35)
  if(s.phase==='jobs'){
   const pool=offers(s);assert.ok(pool.length)
   const j=pool[get(pool.length)]
   roles.add(j.id)
   s=employ(s,j.id)
  }
  const event=story(s)
  choices.add(s.age)
  for(let o of event.choices){
   const future=next(s,event.choices.indexOf(o))
   assert.ok(future.stats.every(x=>Number.isFinite(x)&&x<=100&&x>=0))
   assert.ok(future.energy>=0&&future.energy<=100&&Number.isFinite(future.wallet))
  }
  s=next(s,get(event.choices.length))
 }
 assert.equal(s.history.length,18);assert.equal(s.future.at(-1)[0],65)
 s.badges.forEach(x=>unlocks.add(x))
}
for(const j of jobs){
 const u=defaultSetup(), [_,a,b]=groups[j.g]
 u.stats=[0,0,0,0,0];u.stats[a]=50;u.stats[b]=50
 u.cards=[0,1,2];let s=start(u)
 for(let n=0;n<5;n++)s=next(s,0)
 assert.equal(s.phase,'jobs')
 assert.ok(gate(s,j).ok,j.name)
 assert.equal(employ(s,j.id).role,j.id)
}
console.log({randomRuns:700,uniqueRoles:roles.size,uniqueYears:choices.size,badges:unlocks.size,verifiedJobs:jobs.length})
