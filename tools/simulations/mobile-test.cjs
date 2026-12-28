// Standalone, offline state and pixel tests. Geometry models are not a browser layout engine.
const {setup,assert,createCanvas}=require('./harness.cjs')
const fs=require('node:fs'),path=require('node:path')
const games=['kat','stereo','flight','detention','clown','gesture','seal','mudra','box-trial','cinder']
const phones=[[320,568],[360,640],[390,844],[430,932]]
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const ctx=createCanvas(460,900).getContext('2d')
const data={method:'10 completed rounds per game using seeded jsdom, native canvas, a simulated RAF clock and CSS-scaled pointer events. The first 8 rounds alternate the four phone widths with a 40 px external strip and full height. The last two stress interruption and replay.',limits:'CSS sizes are a calculated flex budget with canvas font estimates and synthetic insets. No browser layout, visual viewport, hardware latency, physical touch or screen reader tested. Outcomes describe scripted checks, not player difficulty.',games:[]}
function wrap(str,size,w,bold=true){
 ctx.font=(bold?'bold ':'')+size+'px sans-serif'
 let lines=1,row=''
 for(const word of str.split(' ')){
  const next=(row?row+' ':'')+word
  if(row&&ctx.measureText(next).width>w){lines++;row=word}else row=next
 }
 return lines
}
function model(id,device,d){
 const w=device.width,h=device.height,content=w-2*clamp(.032*w,10,18),height=h-device.top-device.bottom
 const cv=d.getElementById('game'),ratio=cv.width/cv.height
 const gap=clamp(h*.02-6,5,13),big=h>=730,one=['kat','stereo'].includes(id)
 const full=content/ratio
 const btn=big?clamp(.086*h,62,84):one?clamp(.09*h,60,84):clamp(.076*h,48,70)
 const controls=id==='flight'?clamp(.21*h,108,210):one?btn:2*btn+clamp(w*.02,6,10)+(id==='detention'?(big?54:46)+clamp(w*.02,6,10):0)
 const title=big?1.08*clamp(w*.06,22,34):0
 const signal=11+1.2*clamp(.0375*w,13,17)
 const msg=2.5*(big?clamp(.04*w,15,18):clamp(.037*w,13,16))
 const numGaps=4+Number(big)
 const ch=Math.min(full,height-46-signal-msg-controls-title-numGaps*gap)
 const m=clamp(.039*w,14,18),a=big?clamp(.038*w,14,17):clamp(.0355*w,13,16)
 const name=big?1.08*clamp(w*.08,24,42)+16+gap:1.08*clamp(w*.074,24,44)
 const choices=d.getElementById('choices').hidden?0:clamp(.06*h,46,54)
 const landing=height-name-1.25*m*wrap(d.getElementById('message').textContent,m,content)-1.25*a*wrap(d.getElementById('brief').textContent,a,content,false)-choices-clamp(.075*h,50,68)-44-gap*(5+Number(!!choices))
 assert(ch>=170&&landing>=100,id+' short viewport '+ch+' '+landing)
 const rect={left:(w-ch*ratio)/2,top:device.top+46+gap+title,width:ch*ratio,height:ch}
 cv.getBoundingClientRect=()=>rect
 const pad=d.getElementById('thumbPad')
 if(pad)pad.getBoundingClientRect=()=>({left:(w-content)/2,top:h-device.bottom-controls,width:content,height:controls})
 const minControl=Math.min(btn,(content-3*clamp(w*.02,6,10))/4.5,id==='detention'?big?54:46:Infinity)
 assert(minControl>=44)
 return {canvasPx:[Math.floor(ch*ratio),Math.floor(ch)],landingHeightPx:Math.floor(Math.min(full,landing)),minActionPx:Math.floor(minControl)}
}
function check(id,r){
 const [width,outer]=phones[r%4],strip=r<4||r===8?40:0
 const phone={width,height:outer-strip,top:width>=390?44:6,bottom:width>=390?34:8,calm:r%2===1}
 const seed=307+791*r
 const {w,d,screen,run,click,tick,fire}=setup(id,seed,phone)
 const $=x=>d.getElementById(x),cv=$('game'),opt=$('choices').children.length,round=r+1
 const result={round,seed,viewport:[width,outer],strip,insets:[phone.top,phone.bottom],calm:phone.calm}
 const eq=(s,v)=>assert.equal(run(s),v,id+' R'+round+' '+s)
 const advance=frames=>run("for(let i=0;i<"+frames+"&&state==='play';i++){clock+=1/60;step(1/60)};paint()")
 const send=(el,type,x=0,y=0,pointerId=1)=>{
  const e=new w.MouseEvent('pointer'+type,{bubbles:true,cancelable:true,clientX:x,clientY:y,button:0})
  Object.defineProperty(e,'pointerId',{value:pointerId})
  el.dispatchEvent(e)
 }
 const key=k=>{const b=$('key-'+k);assert(b&&!b.disabled&&!b.hidden,id+' unavailable '+k);send(b,'down');send(b,'up')}
 const touch=(x,y,el=cv,phase=['down','up'],pid=1)=>{
  const rect=el.getBoundingClientRect()
  for(const action of phase)send(el,action,rect.left+x*rect.width/cv.width,rect.top+y*rect.height/cv.height,pid)
 }
 try{
  eq('state','intro');eq('calm',phone.calm);eq('narrow.matches',true)
  const text=d.querySelector('style').textContent
  assert(text.includes('100dvh')&&text.includes('safe-area-inset-bottom')&&text.includes('focus-visible'))
  if(opt){$('choices').children[r%opt].click();result.mode=$('choices').children[r%opt].textContent}
  result.budget=model(id,phone,d)
  const initial=$('message').textContent
  assert(initial&&$('brief').textContent)
  click('start');eq('state','play');assert.equal(d.activeElement,cv)
  const before=run('clock')
  touch(10,10,cv,['cancel'])
  if(r===8){w.dispatchEvent(new w.Event('blur'))}
  else if(r===9){Object.defineProperty(d,'hidden',{value:true,configurable:true});d.dispatchEvent(new w.Event('visibilitychange'));Object.defineProperty(d,'hidden',{value:false})}
  else if(r%2)click('pause')
  else fire('p')
  eq('state','paused');tick(2);eq('clock',before);assert.equal(d.activeElement,$('start'))
  if(r===8)click('more');else click('start')
  eq('state','play');assert($('signal').textContent&&$('signal').style.getPropertyValue('--meter'))
  const px=Buffer.from(screen.data())
  assert(px.some(v=>v>0))
  const loss=r===0||r===5
  if(id==='kat'){
   send($('key-left'),'down',0,0,4);send($('key-left'),'down',0,0,6);send($('key-left'),'up',0,0,6)
   eq('held.has("left")',true);send($('key-left'),'cancel',0,0,4);eq('held.size',0)
   key('space');key('right');advance(1)
   eq('hornX===lane(0)&&target===1&&traffic.filter(t=>t.ticket).length===2&&traffic.every(t=>t.ticket||t.x!==hornX)',true)
   key('space');eq('hornX===lane(0)',true)
   if(!loss)run(`for(let i=0;i<5500&&state==='play';i++){
    const lead=traffic.filter(v=>v.y<550&&v.y>200).sort((a,b)=>b.y-a.y)[0]
    if(lead){
     const row=traffic.filter(v=>Math.abs(lead.y-v.y)<100),ticket=row.find(v=>v.ticket)
     if(ticket)touch(ticket.x,300,'start')
     else if(row.some(v=>v.x===lane(target)))touch([124,240,356].find(x=>!row.some(v=>v.x===x)),300,'start')
    }
    clock+=1/60;step(1/60)
   }`)
   advance(5500)
   result.check='Second pointer cannot release steering. Honk remains on launch lane after steering and preserves both slips through cooldown.'
   result.evidence=run('({hornLaneX:hornX,fines:score,slips})')
  }
  if(id==='stereo'){
   touch(343,370,cv,['down']);touch(380,380,cv,['move']);touch(410,120,cv,['cancel']);eq('finger',null)
   eq('Math.abs(goal-380)<.01',true)
   run('charge=5;foes[0].x=ship+67;foes[1].x=ship+68;bolts=[{x:100,y:200}];paint()')
   assert.equal($('key-space').dataset.ready,'yes');key('space')
   eq('foes[0].life===0&&foes[1].life>0&&charge===0&&bolts.length===0&&missileRadius===68',true)
   const flashX=run('missile');key('right');advance(3);eq('missile',flashX)
   if(!loss)run(`for(let i=0;i<4600&&state==='play';i++){
    if(i%9===0&&foes.length){
     let lead=foes.slice().sort((a,b)=>Math.abs(a.x-ship)-Math.abs(b.x-ship))[0]
     touch(lead.x+cos(wt*(.88+wave*.18)+lead.row*.26)*38,370,'start')
     if(charge===5)handle('space',true)
    }
    clock+=1/60;step(1/60)
   }`)
   advance(4600)
   result.check='Scaled drag cancellation, 67 versus 68 unit missile boundary fixture, bolt clear and launch-column retention.'
   result.evidence=run('({wave,score,shield,remaining:foes.length})')
  }
  if(id==='flight'){
   const pad=$('thumbPad')
   for(let j=0;j<10;j++){
    if(!loss){
     const [x,y]=run('[gates[n].x,gates[n].y]')
     const el=j%2?cv:pad
     touch(x-15,y+12,el,['down']);touch(x,y,el,['move','up'])
     eq('Math.hypot(goal.x-gates[n].x,goal.y-gates[n].y)<.01',true)
    }
    advance(180);eq('n',j+1)
   }
   if(!loss)eq('passed',10)
   result.check='Ten gates resolve on exact 180-tick boundaries. Active runs alternate thumb pad and direct sky aiming.'
   result.evidence=run('({passed,points,perfect:results.filter(x=>x===2).length})')
  }
  if(id==='detention'){
   key('3');eq('tool',2);key('1');send($('quick-1'),'down');send($('quick-1'),'up');eq('shot.x===target(1)[0]&&shot.y===target(1)[1]',true)
   if(loss){
    for(let i=0;i<3;i++){
     for(let k=0;k<100&&run('watch!==2');k++)advance(10)
     key('enter');eq('catches',i+1);advance(115)
    }
   }else for(let i=0;i<56&&run('state')==='play';i++){
    if(run('watch===0&&teach>.45')){const [x,y]=run('target(1)');touch(x,y)}
    if(run('watch!==0||clock>52')){if(i%2)touch(700,527);else key('space')}
    advance(60)
   }
   if(loss)eq('catches',3);else eq('points>=900',true)
   result.check='Switch projectile, throw at the current moving bin via the enlarged button, and bank or face the third catch.'
   result.evidence=run('({points,banked,catches,stash})')
  }
  if(id==='clown'){
   touch(run('cx(0)'),run('cy(0)'));eq('turns',20)
   if(!loss){
    const route=run('dares[0].at===0?[18,19,14,9,4,3,2,1,0,5,10,15,16,17]:[16,15,10,5,0,1,2,3,4,9,14,19,18,17]')
    for(const [i,m] of route.entries()){
     if(run('state')!=='play')break
     if(run('seen('+m+')')&&run('turns')>route.length-i)key('space')
     touch(run('cx('+m+')'),run('cy('+m+')'));tick(1)
    }
   }
   for(let n=0;n<20&&run('state')==='play';n++)key('space')
   if(loss)eq('turns',0)
   result.check='Reject a non-adjacent touch, observe wait turns and navigate the perimeter on active runs.'
   result.evidence=run('({done,turns,strikes,pos})')
  }
  if(id==='gesture'){
   if(!run('choice')){
    key('space');advance(1);key('space');eq('review',0);eq('phase','study')
    if(loss){
     key('space');advance(1)
     for(let i=0;i<3;i++){key(String(run('seq[idx]+1')));advance(1)}
     eq('hearts',0)
    }
   }
   for(let j=0;j<3&&run('state')==='play';j++){
    if(run("phase==='study'")){key('space');advance(1)}
    for(const [i,p] of run('seq').entries()){
     const m=(p+1)%3
     if(i%2)touch(154+m*231,450);else key(String(m+1))
     advance(1)
    }
   }
   result.check='Duel checks one review and surviving or exhausted lives. Learn and winning runs mix counter cards with keys.'
   result.evidence=run('({success,score,round,hearts})')
  }
  if(id==='seal'){
   if(loss)advance(1800)
   else for(let j=0;j<3;j++){
    const n=run('goal')
    if(j===1)touch(144+n*201,525);else key(String(n+1))
    eq('selected===goal',true)
    advance(run('Math.round(4.5/velocity*60)'))
    assert.equal($('key-space').dataset.ready,'yes')
    if(j===1)touch(345,240);else key('space')
    eq('mine',j+1)
    if(j<2){key('space');eq('mine',j+1);advance(79)}
   }
   eq(loss?'rival':'mine',3)
   result.check='Two-pass timeout or exact first-pass selection with a second press blocked during freeze.'
   result.evidence=run('({mine,rival,score})')
  }
  if(id==='mudra'){
   key('h');advance(1);eq('used',true);assert($('key-h').disabled)
   for(let i=0;i<14&&run('state')==='play';i++){
    const n=loss?0:run('route.get(fires.join("")).n')
    if(i%2)touch(164+236*n,465);else key(String(n+1))
    advance(1)
   }
   if(!loss){eq('lit()',3);eq('moves',4)}
   result.check='The hint disables on use. Mix pose cards and controls on shortest routes or repeat Bud to exhaust solvable moves.'
   result.evidence=run('({fires,par,moves,used})')
  }
  if(id==='box-trial'){
   if(loss)advance(2900)
   else for(let j=0;j<8;j++){
    const [x,y]=run('[393+(pad.x-320)*(choice?.88:1)+(choice?(pad.y-220)*.27:0),294+(pad.y-220)*(choice?.78:1)]')
    touch(x,y);advance(34)
    if(!run('inside()'))key('enter')
    eq('inside()',true)
    if(!j){key('space');eq('defend>.8',true)}
    advance(run('Math.round((shot-.145)*60)'))
    assert.equal($('key-space').dataset.ready,'yes');key('space')
    eq('total',j+1)
    advance(68)
   }
   eq('total',loss?0:8)
   result.check='Both projections use scaled touch. Test early recharge, long dash and the narrow counter window or let all volleys pass.'
   result.evidence=run('({round,total,score})')
  }
  if(id==='cinder'){
   const paths=["urdrrdurr","urldrrruru","udrrulururr","urdururrdurr","ruldlururrdrru","ruludrurruldrru","rulurldrdrrdrurr","rulurdrruldrurrur","rulrrdldrurdrrulur"]
   const dirs={u:'up',r:'right',l:'left',d:'down'}
   const route=paths[run('level')]
   touch(150,300,cv,['down']);touch(25,110,cv,['cancel']);eq('moves===par+6&&finger===null',true)
   key(dirs[route[0]]);key('space');eq('undos',1)
   if(loss)for(let n=0;n<30&&run('state')==='play';n++)key(n%2?'down':'up')
   else for(const [i,m] of [...route].entries()){
    if(i%2)key(dirs[m])
    else{touch(400,300,cv,['down']);touch(400+({r:145,l:-145}[m]||0),300+({u:-145,d:145}[m]||0),cv,['up'])}
    advance(1)
   }
   if(!loss){eq('hero[3]',3);eq('moves',6)}
   result.check='A canceled swipe spends no slide. Undo once, then alternate swipe and arrow movement or exhaust slides.'
   result.evidence=run('({level,par,moves,undos,broken:bits(hero[3])})')
  }
  eq('state','done')
  result.result=$('message').textContent
  assert.equal(d.activeElement,$('start'))
  assert.equal($('start').textContent,'Play again')
  assert(!px.equals(screen.data()))
  const end=run('clock');tick(2);eq('clock',end)
  click('start');eq('state','play');eq('clock',0);eq('held.size',0)
  result.pass=true
  return result
 }finally{w.close()}
}
for(const id of games){
 const rounds=[]
 for(let r=0;r<10;r++)rounds.push(check(id,r))
 console.log(id,rounds.length,rounds.map(row=>row.result.slice(0,10)))
 data.games.push({id,rounds})
}
const ledger=data.games.flatMap(({id,rounds})=>rounds.map(row=>{
 const {round,check,result,viewport,strip,insets,mode,calm,budget,evidence,seed}=row
 const metrics=Object.entries(evidence).map(([k,v])=>k+'='+v).join(', ')
 const feature=round===9?'Blur pause and restart':round===10?'Hidden document pause and resume':round%2?'Keyboard pause and resume':'Pause button and resume'
 const scope=viewport.join('×')+' px'+(strip?' less '+strip+' px header':'')+(mode?', '+mode:'')+', '+(calm?'reduced motion':'standard motion')+'. '
 return {id,round,check:scope+feature+'. '+check+' Verify a frozen result and a fresh replay.',evidence:result+' '+metrics+'. Replay entered play at 0 s with inputs clear. Seed '+seed+'. Estimated canvas '+budget.canvasPx.join('×')+' px, landing preview '+budget.landingHeightPx+' px tall, action ≥'+budget.minActionPx+' px, simulated insets '+insets.join('/')+' px.',status:'pass'}
}))
assert.equal(ledger.length,100)
fs.writeFileSync(path.join(__dirname,'early-report.json'),JSON.stringify(ledger,null,2)+'\n')
