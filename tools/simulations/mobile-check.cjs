// Portrait regression suite. Run from any directory with Node and jsdom.
// No rendering engine. Coordinates use explicit fixtures for transformed rectangles.
const {readFileSync,writeFileSync}=require('node:fs')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
const {JSDOM,VirtualConsole}=require('jsdom')
const sizes=[[320,568],[360,640],[390,844],[430,932],[320,528],[360,600],[390,804],[430,892],[320,568],[390,844]]
const games={
'diya-lights':()=>{
 let samples=[]
 for(let j=0;j<5;j++){
   eq(stage,j);eq(tiles.length,n*n)
   const saved=board.join()
   if(j===0){tiles[0].focus();tiles[0].dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));eq(document.activeElement,tiles[1])}
   const spare=tiles.findIndex((_,i)=>!solution.includes(i))
   if(!board.every((x,i)=>x!==affected(spare).includes(i))){tiles[spare].click();$('undo').click();eq(board.join(),saved)}
   if(run%2===1){$('guide').click();assert(hint>=0)}
   for(const i of solution)if(!cleared)tiles[i].click()
   assert(cleared&&board.every(Boolean));eq($('next').hidden,false)
   samples.push(history.length);$('next').click()
 }
 eq(stage,0);return ['Five courts, keyboard focus, tap, undo, guide and campaign replay',{moves:samples,reset:stage}]
},
'echo-tiles':()=>{
 if(run%2)$('pace').click()
 $('go').click();help();eq(phase,'resume');$('go').click()
 let expected=0
 for(let d=1;d<=7;d++){
   flush();eq(phase,'choose')
   if(d<=2){$('repeat').click();flush();eq(tokens,2-d)}
   const rev=(run+d)%2===0
   $(rev?'mirror':'go').click();eq(phase,'input')
   const answer=rev?seq.slice().reverse():seq.slice()
   expected+=answer.length*(rev?20:10)
   answer.forEach(j=>pads[j].click())
   eq(phase,d===7?'end':'next')
   if(d<7)$('go').click()
 }
 eq(score,expected);$('go').click();eq(turn,1);eq(tokens,2);eq(score,0)
 return ['Seven dives, interrupted playback, two replays, reverse scoring and restart',{points:expected,slow,restarted:turn}]
},
'crate-yard':()=>{
 const surface=$('yard'),dirs=$('dirs').children
 let steps=[]
 for(let i=0;i<5;i++){
   eq(level,i)
   const orig=p,first={clientX:20,clientY:20,pointerId:2}
   surface.onpointerdown(first);surface.onpointercancel(first)
   surface.onpointerup({...first,clientX:60});eq(p,orig)
   surface.onpointerdown(first);surface.onpointerup({...first,clientX:32});eq(p,orig)
   if(run%2)$('tip').click()
   for(const ch of routes[i]){
     const [dx,dy]={U:[0,-1],R:[1,0],D:[0,1],L:[-1,0]}[ch]
     if(history.length%2){dirs['ULDR'.indexOf(ch)].click()}
     else{surface.onpointerdown(first);surface.onpointerup({...first,clientX:20+dx*20,clientY:20+dy*20})}
   }
   assert(finished);eq(boxes.join(),goals.join());steps.push(history.length)
   eq(seals,run%2?0:i+1);$('next').click()
 }
 eq(level,0);return ['Five docks using swipes and directional buttons, cancellation, threshold, seal and replay',{steps,restarted:level}]
},
'paddle-duel':()=>{
 $('mode').value=['two','easy','hard'][run%3];$('mode').onchange();$('go').click();eq(state,'live')
 help();eq(state,'paused');$('go').click()
 const r={left:30,top:31,width:innerWidth*.68,height:innerWidth*.68*900/504}
 cv.getBoundingClientRect=()=>r
 const steer=(id,x,y)=>cv.onpointerdown({pointerId:id,clientX:r.left+x*r.width,clientY:r.top+y*r.height})
 steer(5,.25,.75);steer(6,.75,.25);step(.02);eq(Math.round(y[0]),126)
 if(mode==='two')eq(Math.round(y[1]),378)
 cv.onpointermove({pointerId:5,clientX:r.left+r.width*.5,clientY:r.top});eq(hands.get(5).i,0)
 cv.onpointercancel({pointerId:5});cv.onlostpointercapture({pointerId:6});eq(hands.size,0)
 // Recreate return and goal boundaries without a real-time player.
 for(let j=0;j<2;j++){Object.assign(ball,{x:69,vx:-360,y:y[0],vy:0});step(.004)}
 $('boost1').click();assert(armed[0]);Object.assign(ball,{x:69,vx:-360,y:y[0],vy:0});step(.004);assert(ball.power)
 for(let i=0;i<5;i++){if(i)$('go').click();ball.x=912;ball.vx=400;step(.005);eq(points[0],i+1)}
 eq(state,'finished');assert(/Bottom|Green/.test($('headline').textContent));$('go').click();eq(points.join(),'0,0')
 return ['Projected touch coordinates, player lock, cancel, pause, charge and five staged goal crossings, then rematch',{mode,score:'5 to 0',restarted:state,fixture:'Ball contacts and goal line set directly'}]
},
'orbit-guard':()=>{
 const r={width:innerWidth-20,height:innerWidth-20,top:50,left:10}
 sky.getBoundingClientRect=()=>r
 sky.onpointerdown({clientX:10+r.width,clientY:50+r.height/2,pointerId:2});eq(angle,0);eq(state,'live')
 aim({clientX:10+r.width/2,clientY:50+r.height/2});eq(angle,0)
 help();eq(state,'pause');$('launch').click()
 let pulseCount=0
 for(let w=0;w<3;w++){
   for(let j=0;j<2200&&state==='live';j++){
     if(rocks.length){const a=rocks[0].a;sky.onpointermove({clientX:10+r.width/2+95*Math.cos(a),clientY:50+r.height/2+95*Math.sin(a)})}
     if(reserve&&!pulse){$('flare').click();pulseCount++}
     step(.03)
   }
   assert(hp>0);eq(state,w===2?'won':'clear');if(w!==2)$('launch').click()
 }
 const result={points:score,hull:hp,pulseCount};assert(pulseCount>0);$('launch').click();eq(hp,5);eq(score,0);return ['Pointer steering, centre dead zone, pause, all three waves, pulse and restart',result]
},
'quiet-field':()=>{
 $('size').value=run%2?'9':'7';$('size').onchange()
 const first=[0,n-1,n*n-1,n*(n-1),Math.floor(n*n/2)][run%5]
 const b=cells[first];b.onpointerdown({button:0});b.onpointercancel();flush();eq(flags.size,0)
 b.click();eq(counts[first],0);assert(started)
 const [a,other]=hazards
 cells[a].onpointerdown({button:0});flush();assert(flags.has(a));cells[a].onclick({detail:1});assert(flags.has(a))
 $('mode').click();cells[a].click();assert(!flags.has(a));$('mode').click()
 if(run%3){$('probe').click();cells[other].click();assert(!glove)}
 for(let i=0;i<n*n;i++)if(!hazards.has(i))cells[i].click()
 assert(finished);eq(seen.size,n*n-total);eq(flags.size,total)
 const result={size:n,first,opened:seen.size,thistles:flags.size};$('new').click();assert(!finished&&!started);return ['Press cancellation, opening protection, long press, tool changes, safe plot completion and reset',result]
},
clay:()=>{
 for(let j=0;j<5;j++){
   eq(round,j);click('h'+((j+run)%3));eq(slot,(j+run)%3)
   if(j===0||j===2){click('peek');assert(open)}
   if(j===3)assert(at('peek').disabled)
   click(j===4?'hold':'o'+((j+run)%3))
 }
 eq(peek,0);return ['Five swaps or keeps with both peeks consumed, disabled state and replay',{points:pts,peeks:peek}]
},
thela:()=>{
 if(run%2){const first=line[0];click('call');eq(line.at(-1),first);assert(at('call').disabled)}
 let served=0,expected=0
 for(let i=0;i<9&&!ended;i++){
   const next=run%3&&line.slice(0,4).includes(last)?last:line[0],before=earn(next)
   served+=before.sales;expected+=before.coins
   click('cook'+next);eq(tally,served);eq(profit,expected);eq(line.length,12-served)
 }
 return ['Complete service with front tips, batch preview reconciliation and alternating last call',{served,profit,turns:turn}]
},
andolan:()=>{
 function find(a=[],start=0,b=Array(9).fill(0)){
  if(a.length===5)return count(b)===6?a:null
  for(let i=start;i<9;i++){const q=find([...a,i],i+1,light(b,i));if(q)return q}
 }
 const route=find();assert(route)
 click('w'+(run%9));click('meet');click('undo');eq(day,0);assert(!board.some(Boolean))
 for(const i of route){if(ended)break;click('w'+i);eq(pick,i);click('meet')}
 eq(count(board),6);return ['Generated ward plan, meeting rollback, all six lines and replay',{wards:route,lines:count(board)}]
},
jhk:()=>{
 while(!ended&&ball<6){
   if(ball===3&&free){click('reset');eq(used.length,0);assert(at('reset').disabled)}
   const [b,f]=layout[ball],safe=[0,1,2,3].filter(j=>!used.includes(j)&&j!==f)
   const j=run%4===0&&!used.includes(f)?f:safe.includes(b)?b:safe[0]
   const val=outcome(j),before=runs,w=wk;click('s'+j)
   eq(runs,before+(val==='W'?0:val));eq(wk,w+Number(val==='W'))
   if(!ended)assert(at('s'+j).disabled)
 }
 return ['Full innings with shot lockout, wickets or spare bat and replay',{balls:ball,runs,wickets:wk}]
},
ay:()=>{
 for(let j=0;j<5;j++){
   const [,hold,where]=layout[j]
   assert(at('yes').disabled&&at('no').disabled);click('d'+(1-where));click('d'+where)
   click(hold?'no':'yes');eq(res,2);assert(at('d'+where).classList.contains('proof'));click('next')
 }
 eq(pts,10);return ['Five evidence changes and verdicts, proof highlight, scoring and replay',{score:pts}]
},
sabha:()=>{
 click('hint');assert(at('hint').disabled)
 for(let j=0;j<7;j++){
  const correct=timeline.filter(t=>t[0]<deck[j][0]).length
  eq(root.querySelectorAll('.rail button').length,j+3)
  click('g'+correct);assert(root.querySelector('.rail .hi'));click('next')
 }
 eq(pts,7);return ['Decade clue, all seven insertions from 3 to 9 gaps, highlighted placement and retry',{score:pts,stamps:timeline.length}]
},
rang:()=>{
 const probe=[0,1,2].find(j=>layout[0][j]!==2||layout[0][(j+1)%3]!==4);click('b'+probe);click('undo');eq(pot.join(),'3,3,3')
 for(let n=0;n<18&&!ended;n++){click('b'+pot.findIndex((v,i)=>v>layout[phase][i]));eq(pot.reduce((a,b)=>a+b),9)}
 eq(phase,3);return ['Three murals, undo, nine drop conservation and replay',{murals:phase,pours:total}]
},
original:()=>{
 for(let j=0;j<5;j++){
   const bad=layout[j][2].findIndex(c=>!c[1]);click('a'+(run%3===0&&j===0?(bad+1)%3:bad))
 }
 eq(pts,run%3===0?4:5);return ['Five hearings with correct answers and a deliberate miss on selected runs',{correct:pts}]
},
silhouettes:()=>{
 for(let j=0;j<6;j++){
   const [v,a,choices]=layout[j];eq(a,j<3?v:v^3);click('turn');eq(root.querySelectorAll('button[data-act^=v]').length,3);click('v'+choices.indexOf(a))
 }
 eq(pts,6);return ['Three direct and three mirrored silhouettes, card turn and replay',{score:pts}]
}
}
function test(id,run,play){
 const [width,height]=sizes[run],quiet=run%2===1,seed=1093+run*757
 const html=readFileSync(resolve(__dirname,'../../projects',id,'index.html'),'utf8')
 assert(html.includes('100dvh')&&html.includes('safe-area-inset-bottom')&&html.includes('viewport-fit=cover'))
 const vc=new VirtualConsole(),errors=[]
 vc.on('jsdomError',e=>errors.push(e.message))
 const {window:w}=new JSDOM(html,{runScripts:'outside-only',virtualConsole:vc,pretendToBeVisual:true})
 try{
  let random=seed,n=0
  w.Math.random=()=>((random=random*16807%2147483647)-1)/2147483646
  const stub=()=>{},gradient=()=>({addColorStop:stub})
  const ctx=new Proxy({createLinearGradient:gradient,createRadialGradient:gradient,measureText:()=>({width:100})},{get:(o,k)=>o[k]||stub})
  w.HTMLCanvasElement.prototype.getContext=()=>ctx
  w.Element.prototype.setPointerCapture=stub
  w.innerWidth=width;w.innerHeight=height;w.matchMedia=q=>({matches:q.includes('reduce')&&quiet})
  w.requestAnimationFrame=()=>1;w.cancelAnimationFrame=stub
  const timers=new Map()
  w.setTimeout=f=>{timers.set(++n,f);return n};w.clearTimeout=id=>timers.delete(id)
  w.flush=()=>{for(let k=0;k<100&&timers.size;k++){const [key,cb]=timers.entries().next().value;timers.delete(key);cb()}}
  w.eq=assert.equal;w.run=run;w.assert=assert
  const doc=w.document
  w.at=k=>doc.querySelector('[data-act="'+k+'"]')
  w.click=k=>{const b=w.at(k);assert(b&&!b.disabled,k);b.click()}
  w.help=()=>{
   const d=doc.querySelector('.portraitHelp')
   d.showModal??=()=>d.setAttribute('open','');d.close??=()=>d.removeAttribute('open')
   doc.querySelector('.portraitTip').click();assert(d.open);d.querySelector('button').click();assert(!d.open)
  }
  w.eval(doc.querySelector('script').textContent+'\n;help();window.result=('+play.toString()+')();'+(doc.querySelector('#voice')?`
  assert(ended)
  const originalLayout=JSON.stringify(layout)
  click(run%2?'again':'new')
  assert(!ended);if(run%2)eq(JSON.stringify(layout),originalLayout)
  result[1].replay=run%2?'again':'new'
  `:''))
  assert.deepEqual(errors,[])
  const [check,evidence]=w.result
  return {id,round:run+1,check,evidence:width+'×'+height+' window, seeded '+seed+', '+(quiet?'reduced':'normal')+' motion. '+Object.entries(evidence).map(([k,v])=>k+' '+String(v)).join(', ')+'. Simulated with jsdom and canvas stubs. Visual fit unverified.',status:'pass'}
 }finally{w.close()}
}
const ledger=[]
for(const [id,play] of Object.entries(games)){
 const rounds=[]
 try{for(let r=0;r<10;r++)rounds.push(test(id,r,play));console.log(id,rounds.length)}
 catch(e){console.log('FAIL',id,rounds.length+1,e.stack.slice(0,580));process.exitCode=1}
 ledger.push(...rounds)
}
if(!process.exitCode){
 assert.equal(ledger.length,150)
 writeFileSync(resolve(__dirname,'recent-report.json'),JSON.stringify(ledger,null,2)+'\n')
}
