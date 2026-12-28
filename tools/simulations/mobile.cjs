// Regression harness. Run with Node 24, jsdom and @napi-rs/canvas on NODE_PATH.
// jsdom has no layout engine. Geometry estimates are a design check, not measured browser bounds.
const fs=require('node:fs'),path=require('node:path'),{JSDOM}=require('jsdom')
const {createCanvas}=require('@napi-rs/canvas'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..')
const regressions=fs.readFileSync(path.join(__dirname,'routes.txt'),'utf8')
const ledger=[]
const sizes=[[320,568,0,0],[360,640,20,8],[390,844,47,34],[430,932,59,34]]
const games=['eight','cue','cue2','earth','conf','yuga-arena','afterglow','dojo','akhri','yuga']
const pool=id=>['eight','cue','cue2'].includes(id),live=id=>['earth','conf','yuga-arena'].includes(id)
const checkTap={
 eight:"tap(balls[1].x,balls[1].y);assert(Math.abs(angle-Math.atan2(-190,150))<1e-6)",
 cue:"tap(370,260);assert(Math.abs(angle)<1e-6)",
 cue2:"tap(balls[1].x,balls[1].y);assert(Math.abs(angle-Math.atan2(balls[1].y-ball.y,balls[1].x-ball.x))<1e-6)",
 earth:"tap(165,377);assert.equal(chosen,2);assert.equal($('l2').getAttribute('aria-pressed'),'true')",
 conf:"tap(742,333);assert.equal(mode,'live');assert(Math.abs(aim[0]-742)<1e-6);assert(Math.abs(aim[1]-333)<1e-6)",
 'yuga-arena':"tap(...target(me));assert.equal(mode,'live');assert.equal(aim[0],target(me)[0]);assert.equal(aim[1],target(me)[1])",
 afterglow:"tap(...at(1));assert.equal(path.at(-1),1);assert.equal($('lit').textContent,'2 / 12 lit')",
 dojo:"$('lesson').click();$('actions').children[deck[0][0]].click();assert.equal(step,1);assert.equal($('studyRow').children[0].dataset.state,'correct')",
 akhri:"$('m1').click();assert.equal(energy,4);assert.equal(life,maxHP);assert.equal(rival,enemyMax-1)",
 yuga:"$('picks').children[2].click();assert.equal(players[0].id,2);assert.equal($('picks').children.length,5);assert.equal(round,1)"
}
const status={
 eight:'shots',cue:'budget',cue2:'rack',earth:'chosen',conf:'Math.round(time)', 'yuga-arena':'me.points',afterglow:'path.length',dojo:'step',akhri:'energy',yuga:'round'
}
const tapName={
 eight:'aimed at solid 1',cue:'aligned the first two rings',cue2:'aimed at the 8',earth:'selected bottom bridge',
 conf:'set a summit destination','yuga-arena':'snapped to the gold lamp',afterglow:'lit the adjacent stone',
 dojo:'revealed the first correct move',akhri:'guarded the first strike',yuga:'chose Vana and dealt five offers'
}
const touch={
 earth:["Tap each bridge and clamp outside positions","for(let [y,n] of [[-8,0],[240,1],[661,2]]){tap(200,y);assert.equal(chosen,n)};$('l0').click();assert.equal(chosen,0)","Extreme taps resolve to top and bottom, and lane buttons override taps."],
 afterglow:["Reject repeat and diagonal steps","tap(...at(5));assert.equal(path.length,1);tap(...at(1));tap(...at(0));assert.equal(path.length,2);$('undo').click();assert.equal(path.length,1);assert.equal(undos,1)","Illegal steps leave the trail unchanged. One valid move and undo consume one undo."],
 dojo:["Preserve focus through a wrong move","$('lesson').click();$('hint').click();let i=(deck[0][0]+1)%4;$('actions').children[i].focus();$('actions').children[i].click();assert.equal(lives,2);assert.equal(step,0);assert.equal(document.activeElement,$('actions').children[i]);assert(showHint)","The recreated move button retains focus, the hinted card remains and one life is lost."],
 akhri:["Enforce single-use elements","$('element').selectedIndex=1;$('element').dispatchEvent(new Event('change'));$('m3').click();$('m3').click();assert(spent);assert.equal(round,1);assert($('m3').disabled);assert($('arena').disabled)","Frost locks the loadout and an immediate second press cannot spend another turn."],
 yuga:["Keep keyboard focus and prevent a repeat claim","$('picks').firstChild.focus();$('picks').firstChild.click();assert($('picks').contains(document.activeElement));$('picks').firstChild.click();assert($('picks').contains(document.activeElement));let n=round;let unavailable=[...$('picks').children].find(b=>b.disabled);assert(unavailable);unavailable.click();assert.equal(round,n)","Focus moves to an available offering and selecting a taken card leaves the round intact."]
}
const limits={
 eight:["Pocket and scratch ordering","pocket(balls[1]);pocket(balls[2]);pocket(balls[3]);pocket(balls[4]);pocket(ball);settle();assert.equal($('result').textContent,'Rack over')","The winning 8 plus a scratch still loses."],
 cue:["Only credit gates in order","ball.x=map[2][1][0];ball.y=map[2][1][1];ball.vx=200;step(.001);assert.equal(gate,0);ball.x=map[2][0][0];step(.001);assert.equal(gate,1)","Passing through ring two before ring one earns no link."],
 cue2:["Scratch priority and centre bonus","contact=true;balls[1].out=true;ball.x=480;ball.y=258;assert.equal(evaluate().n,130);ball.out=true;assert.equal(evaluate().n,0);assert.equal(evaluate().note,'scratch')","A centred finish earns 130 while losing both balls scores zero."],
 earth:["Spell cooldown boundary","$('s0').click();assert.equal(cd[0],5.4);let hp=mob[1][1].hp;action(0);assert.equal(hp,mob[1][1].hp);update(.01);assert(cd[0]<5.4);assert($('s0').disabled)","An immediate second Ember cannot deal damage, and its 5.4 s timer starts decreasing."],
 conf:["Pulse reach and cooldown","start();opponent.x=me.x+175;opponent.y=me.y;cast(0);assert(opponent.vx>0);assert.equal(cd[0],4.6);assert.equal(opponent.lag,.74);cast(1);assert.equal(shimmer,2);assert.equal(cd[1],10)","A target at 175 units is pushed, and Pulse and Rally start separate 4.6 s and 10 s timers."],
 'yuga-arena':["Strike and prompt agree at the boundary","for(let d of [56,57,58]){begin();start();let [x,y]=target(me);me.x=x+d;me.y=y;paint();assert.equal($('strike').textContent==='Strike now!',d<=57);strike();assert.equal(me.points,d<=57?1:0);pause()}","Both the button and strike accept 56 and 57 units and reject 58."],
 afterglow:["Recover from an early exit","for(let i of [1,2,3,7,11])tap(...at(i));assert(closed);assert.equal($('result').textContent,'Too early');$('again').click();assert(!closed);assert.equal(path.at(-1),7);assert.equal(undos,1)","The early diamond opens Undo, restoring stone seven with one undo remaining."],
 dojo:["Student-specific hint budget","$('student').selectedIndex=1;$('student').dispatchEvent(new Event('change'));assert.equal(lives,4);$('lesson').click();$('hint').click();assert(!showHint);assert($('hint').disabled);assert.equal(hints,0)","Flint starts with four lives and no active hint button."],
 akhri:["Insufficient stamina","$('m0').click();assert.equal(energy,1);assert($('m0').disabled);key('1');assert.equal(round,1);$('m2').click();assert.equal(energy,4)","Strike cannot run twice at one stamina. Breathe restores three."],
 yuga:["One Invoke per match","begin(0);$('guide').lastChild.click();assert.equal(players[0].lit,1);let n=round;choose(-1);assert.equal(round,n);assert(!blessing)","Invoke spends exactly one blessing. Repeating the command leaves the round intact."]
}
const outcomes={
 eight:'Four opening pots, early-8 loss and a ten-shot clean finish followed by a twelve-shot reset.',
 cue:'All five one-shot circuits, then a fresh ten-stroke budget.',
 cue2:'All five opening cuts, then a three-win match and score reset.',
 earth:'Selected lane, cast spell, paused, completed a timed siege and started the replay.',
 conf:'Completed a timed summit win and started the replay.',
 'yuga-arena':'Lit all eight lamps ahead of the rivals and restarted the clock.',
 afterglow:'Solved all three paths and returned to field one.',
 dojo:'Earned four seals, restarted, spent a hint and lost all three lives.',
 akhri:'Resolved and retried all nine arena and element combinations.',
 yuga:'Finished within twelve rounds, then started another match.'
}
function geometry(id,width,screen,t,b){
 const h=screen-40,room=h-Math.max(t,5)-Math.max(b,7)
 const rail=Math.min(16,Math.max(8,.026*width)),span=width-2*rail,g=h<=605?5:Math.min(14,Math.max(5,(room-456)*.049))
 const ratios={eight:516,cue:520,cue2:516,earth:480,conf:536,'yuga-arena':570,afterglow:590,dojo:428,akhri:414,yuga:378}
 let widthPx=span,heightPx=span*ratios[id]/960
 if(pool(id)){
  widthPx=Math.min(span-114,Math.max(153,(room-(id==='cue2'?225:203))*ratios[id]/960),388)
  heightPx=widthPx*960/ratios[id]
  assert(span-widthPx>=109)
 }else if(id==='afterglow'){
  widthPx=Math.min(span,Math.max(250,(room-262)*1.14))
  heightPx=widthPx*590/680
  assert(widthPx*105.4/680>=43)
 }else if(id==='dojo')heightPx-=span*.118
 else if(id==='akhri')heightPx-=span*.039
 const minTap=Math.max(46,Math.min(64,room*.082))
 const extra={eight:147,cue:147,cue2:174,earth:159+minTap*2,conf:165+minTap,'yuga-arena':161+minTap,afterglow:122+minTap*2,dojo:142+minTap*2,akhri:158+minTap,yuga:180+minTap}
 const extraRows={earth:66,conf:64,'yuga-arena':59,dojo:105,akhri:118,yuga:77}
 const estimate=heightPx+extra[id]+(extraRows[id]||0)+g*(pool(id)?4:7)
 return {h,room,width:widthPx,height:heightPx,estimate}
}

function simulate(id){
 let html=fs.readFileSync(path.join(root,'projects',id,'index.html'),'utf8')
 assert(html.includes('safe-area-inset-bottom')&&html.includes('100dvh')&&html.includes('prefers-reduced-motion'))
 assert(!/fetch\(|localStorage|sessionStorage/.test(html))
 let completion=0
 const report=(n,check,evidence)=>ledger.push({id,round:n,check,evidence,status:'pass'})
 function setup(size=0,native=false,low=false,seed=4321){
  const dom=new JSDOM(html,{url:'about:blank',runScripts:'outside-only',pretendToBeVisual:true})
  const w=dom.window,d=w.document,canvas=d.querySelector('canvas')
  const [width,screen,t,b]=sizes[size],box=geometry(id,width,screen,t,b)
  let raf=[],clock=0,errors=[],cid=0
  w.addEventListener('error',e=>errors.push(e.message))
  w.matchMedia=q=>({matches:low&&q.includes('reduce')})
  w.Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
  w.innerWidth=width;w.innerHeight=box.h
  w.requestAnimationFrame=f=>{raf.push([++cid,f]);return cid}
  w.cancelAnimationFrame=n=>{raf=raf.filter(([i])=>i!==n)}
  w.framesN=(n,dt=16.667)=>{for(let i=0;i<n;i++){clock+=dt;let list=raf;raf=[];for(let [,f] of list)f(clock)}}
  w.waitMotion=()=>{let n=0;while(raf.length&&n++<1200)w.framesN(1,40);assert(!raf.length)}
  w.assert=assert
  w.key=key=>d.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))
  const data=()=>{let y=97,h=box.height,x=9,span=box.width
    if(!d.documentElement.classList.contains('hand'))return {top:20,left:35,width:780,height:780*canvas.height/canvas.width}
    if(id==='afterglow'){span*=960/680;x-=(span-box.width)/2}
    if(id==='dojo'||id==='akhri')h=span*canvas.height/canvas.width
    return {top:y,left:x,width:span,height:h}
  }
  canvas.getBoundingClientRect=data
  canvas.setPointerCapture=()=>{}
  w.hit=(type,x,y,primary=true,pointerId=7)=>{
   let r=data(),X=x/960,Y=y/(canvas.height/1.5),turn=pool(id)&&d.documentElement.classList.contains('hand')
   const evt=new w.Event(type,{bubbles:true,cancelable:true})
   Object.assign(evt,{clientX:r.left+(turn?Y:X)*r.width,clientY:r.top+(turn?1-X:Y)*r.height,isPrimary:primary,pointerId,button:0})
   canvas.dispatchEvent(evt)
  }
  w.tap=(x,y)=>{w.hit('pointerdown',x,y);w.hit('pointerup',x,y)}
  let frame
  if(native){
   frame=createCanvas(canvas.width,canvas.height)
   const make=d.createElement.bind(d)
   d.createElement=(name,...a)=>name==='canvas'?createCanvas(1,1):make(name,...a)
   canvas.getContext=()=>frame.getContext('2d')
  }else{
   const stub=new Proxy({}, {get(o,k){return k in o?o[k]:k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}}})
   w.HTMLCanvasElement.prototype.getContext=()=>stub
  }
  const code=d.querySelector('script').textContent
  w.eval(code+'\n;'+regressions+'\n;window.spec=t=>eval(t);')
  function finish(){assert.deepEqual(errors,[]);w.close()}
  return {w,d,box,frame,finish,run:w.spec}
 }
 const exec=(f,cb)=>{try{return cb(f)}finally{f.finish()}}
 for(let i=0;i<4;i++){
  exec(setup(i,i===3,i>=2),({run,box,d,frame})=>{
   assert(d.documentElement.classList.contains('hand'))
   assert.equal(d.getElementById('veil').parentElement,d.body)
   assert.equal(d.documentElement.style.getPropertyValue('--vh'),box.h+'px')
   assert.equal(run('low'),i>=2)
   assert(box.estimate<=box.room+1,id+' budget '+box.estimate+'/'+box.room)
   if(pool(id))assert.equal(d.getElementById('power').getAttribute('aria-orientation'),'vertical')
   if(live(id))assert.equal(d.getElementById('go').parentElement.id,'playBar')
   run(checkTap[id])
   let shades=''
   if(frame){
    const data=frame.getContext('2d').getImageData(0,0,frame.width,frame.height)
    let bins=new Set()
    for(let j=0;j<data.data.length;j+=4012)bins.add(data.data[j]*65536+data.data[j+1]*256+data.data[j+2])
    assert(bins.size>50);shades=' Native canvas yielded '+bins.size+' sampled RGB values.'
   }
   const [width,height]=sizes[i]
   report(i+1,width+'×'+height+' portrait with a 40 px host allowance',(i>=2?'Reduced motion. ':'')+'jsdom '+tapName[id]+'. Modelled board '+Math.round(box.width)+'×'+Math.round(box.height)+' px within '+box.room+' px usable height.'+shades)
  })
 }
 exec(setup(1),({run,w,d})=>{
  run(checkTap[id]);let n=run(status[id])
  w.innerWidth=870;w.innerHeight=400;w.dispatchEvent(new w.Event('resize'));w.framesN(1)
  assert(!run('hand'));assert.equal(d.getElementById('veil').parentElement.className,'board')
  if(pool(id)){assert.equal(d.getElementById('power').getAttribute('aria-orientation'),'horizontal');run('tap(ball.x+42,ball.y);assert(Math.abs(angle)<1e-6)')}
  w.innerWidth=360;w.innerHeight=545;w.dispatchEvent(new w.Event('resize'));w.framesN(1)
  assert(run('hand'));assert.equal(+run(status[id]),+n)
  assert.equal(d.documentElement.style.getPropertyValue('--vh'),'545px')
  report(5,'Rotate to landscape and return during play','Reflow restored portrait with 545 px of viewport height, preserving '+status[id]+' = '+n+'.')
 })
 exec(setup(1),({run})=>{
  if(pool(id)||id==='conf'||id==='yuga-arena'){
   run("hit('pointerdown',220,160);assert.equal(drag,7);hit('pointerdown',14,29,false,8);assert.equal(drag,7);hit('pointercancel',110,120);assert.equal(drag,null)")
   if(pool(id))run("let oldAngle=angle;hit('pointermove',4,9);assert.equal(angle,oldAngle);$('fine').click();$('right').click();assert(Math.abs(angle-oldAngle-.002)<1e-6)")
   else run("assert.equal(aim,null);$('runTo').click();assert(aim)")
   report(6,'Cancel a drag with a second finger present','Secondary input ignored, drag cleared and '+(pool(id)?'fine aim moved by 0.002 rad.':'thumb navigation acquired a fresh target.'))
  }else{
   const [title,test,note]=touch[id];run(test);report(6,title,note)
  }
 })
 exec(setup(0),({run})=>{const [title,test,note]=limits[id];run(test);report(7,title,note)})
 exec(setup(1),({run,w,d})=>{
  if(live(id))run("$('go').click();framesN(5)")
  const q=d.getElementById('handHelp');q.click();assert(d.getElementById('handManual').hasAttribute('open'));assert.equal(d.activeElement.id,'handClose')
  const state=run(live(id)?'time':status[id])
  w.key('1');w.key('ArrowRight');w.framesN(10)
  assert.equal(run(live(id)?'time':status[id]),state)
  w.key('Escape');assert(!d.getElementById('handManual').hasAttribute('open'))
  assert.equal(d.activeElement.id,live(id)?'again':'handHelp')
  if(live(id))run("assert.equal(mode,'paused');$('again').click();let startT=time;framesN(2);assert(time<startT)")
  report(8,'Open guide, attempt play input, then Escape',live(id)?'Clock stayed frozen for ten queued frames and resumed only after Resume.':'Guide isolated play commands and returned focus to Help.')
 })
 for(let k=0;k<10;k++){
  exec(setup(k%4,false,k%2===1,4321),({run,w})=>{
   let seen=run("let veils=0;let originalVeil=veil;veil=(...args)=>{originalVeil(...args);assert.equal(document.activeElement.id,'again');assert(document.querySelector('main').inert);veils++};games["+JSON.stringify(id)+"]();veils")
   assert(seen>=1);completion+=seen
  })
 }
 report(9,'Exercise result and replay logic',outcomes[id])
 report(10,'Repeat complete games ten times','Ten seeded regression runs across the four portrait fixtures opened '+completion+' result, stage or pause sheets with focus on the primary button. Five runs used reduced motion.')
 console.log('PASS',id,completion)
}
for(const id of games)simulate(id)
assert.equal(ledger.length,100)
fs.writeFileSync(path.join(__dirname,'portfolio-report.json'),JSON.stringify(ledger,null,2)+'\n')
