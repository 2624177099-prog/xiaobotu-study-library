import React from 'react'
const strokes=[
'M1 1H17V3H3V15H17V17H1Z M6 4H8V5H16V7H12V9H16V11H13V12H15V13H16V14H13V13H11V12H10V13H8V14H5V13H7V12H9V11H4V9H10V7H7V8H4V7H5V6H6Z',
'M1 1H3V2H4V3H5V5H3V4H2V3H1Z M1 7H5V13H6V14H8V15H18V17H6V16H4V15H3V16H2V17H0V15H1V14H3V9H1Z M10 1H13V2H14V3H16V4H18V6H16V7H13V8H17V10H13V14H10V13H11V10H6V8H11V7H7V6H5V4H7V3H9V2H10Z M9 5H14V4H13V3H10V4H9Z M8 11H10V12H9V13H7V14H6V12H8Z M14 11H16V12H17V13H18V14H16V13H15V12H14Z',
'M3 2H9V1H16V3H11V4H18V6H11V7H16V12H11V13H16V14H11V15H18V17H1V15H8V14H3V13H8V12H3V7H8V6H1V4H8V3H3Z M5 8V9H8V8Z M11 8V9H14V8Z M5 10V11H8V10Z M11 10V11H14V10Z',
'M2 1H17V4H14V8H18V11H14V17H11V11H7V13H6V15H5V16H4V17H1V15H2V14H3V13H4V11H1V8H4V4H2Z M7 4V8H11V4Z'
]
export function Logo(){
 return <svg role="img" aria-label="医途重开" viewBox="-2 -2 87 25" className="titleart" shapeRendering="crispEdges">
  <defs><linearGradient id="paper" x2="0" y2="1"><stop offset="0.67" stopColor="#fffef0"/><stop offset="0.68" stopColor="#c6eeff"/></linearGradient><linearGradient id="lemon" x2="0" y2="1"><stop stopColor="#fff9ac"/><stop offset=".20" stopColor="#ffe769"/><stop offset=".70" stopColor="#ffda4a"/><stop offset=".71" stopColor="#ffae32"/></linearGradient></defs>
  {[2,0,1].map((v,n)=><g key={n}>{strokes.map((d,i)=><path key={i} transform={'translate('+(i*21.55)+' '+(n===0?2:0)+')'} d={d} stroke={n===2?'none':'#102e43'} strokeWidth={n===0?2.9:2.4} fillRule="evenodd" fill={n===2?(i<2?'url(#paper)':'url(#lemon)'):n===0?'#235476':'#102e43'}/>)}</g>)}
 </svg>
}
const hair=[
['....iiiiiiii....','...iBBBBBBi.....','..iBBBBBBBBii...','.iBbbBBBBBBBBi..','.ibBBBBBBBBBBBi.','.iBBBBBBBBBBBBi.','.iBBBiBBiBBBBBi.','.iBBiFFBFFiBBBi.','.iBiFFFFFFFiBBi.'],
['......iii.......','....iiBBBi......','...iBBBBBBiii...','..iBBbbbBBBBBi..','.iBBbbBBBBBBBBi.','.iBBBBBBBBBBBBi.','.iBBBBBiBBBBBBi.','.iBBBiFFFiiBBBi.','.iBBiFFFFFFiBBi.'],
['................','....iiiiiiii....','...iBBBBBBBBi...','..iBBbbbBBBBBi..','..iBBBBBBBBBBi..','..iBBBBBBBBBBi..','..iBBBBBBBBBBi..','..iBiiiiiiiiBi..','..iBFFFFFFFFBi..'],
['.....iiiiii.....','...iiBBBBBBii...','..iBBBBbbbbBBi..','..iBBbbBBBBBBi..','.iBBBBBBBBBBBBi.','.iBBBBBBBBBBBBi.','.iBBBiBBBBBBBBi.','.iBBiFFiBBiBBBi.','.iBiFFFFiFFFiBi.']]
export function Face({n=0,size=52}){
 const chars=[...hair[n%4],'.iFFFiFFFFiFFFi.','.iSFFiFFFFiFFSi.','..iFPFFFFFFPFi..','...iFFFiiFFFi...','....iiFFFFii....','...iwWiiiiWwi...','..iWWWiTTiWWWi..','..iWWwTTTTwWWi..','..iwWwTiTTwWwi..']
 const colors={i:'#172f42',B:['#443339','#6a4339','#273745','#364451'][n%4],b:'#916058',F:'#ffdcac',S:'#f0a474',P:'#f7987c',W:'#ffffff',w:'#b0dce9',T:['#169a8d','#f0735b','#4a90ce','#d59c46'][n%4]}
 return <svg aria-hidden="true" width={size} height={size*1.125} viewBox="0 0 16 18" shapeRendering="crispEdges">{chars.map((row,y)=>row.split('').map((a,x)=>a==='.'?null:<rect key={x} x={x} y={y} width="1" height="1" fill={colors[a]}/>))}</svg>
}
export function Glint(){return <svg viewBox="0 0 9 11" aria-hidden="true" shapeRendering="crispEdges"><path fill="#fff" d="M4 0h1v3h1v1h3v2H6v1H5v4H4V7H3V6H0V4h3V3h1z"/></svg>}
export function Scene({n,children}){return <div className={'scene s'+n}>{children}</div>}
export function Heart(){return <svg width="25" height="21" viewBox="0 0 11 9" shapeRendering="crispEdges" aria-hidden="true"><path d="M1 0h3v1h1v1h1V1h1V0h3v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V4H0V1h1z" fill="#ea4d58"/><path fill="#fff4e2" d="M2 1h2v1H3v1H2z"/></svg>}
