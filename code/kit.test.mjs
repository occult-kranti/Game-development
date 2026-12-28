import {createRequire} from 'node:module';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {seeded, recordRun, readRun} from './replay.mjs';
import {canvasPoint,bindPointer} from './pointer.mjs';
import {fixedClock} from './clock.mjs';
import {course,cross,interval} from '../starters/dusk-ferry/rules.mjs';

test('independent streams reproduce a route and known first draw',()=>{
  assert.equal(seeded(0)(),1013904223/4294967296);
  assert.deepEqual(course(seeded(73)),course(seeded(73)));
  assert.throws(()=>seeded(-1));
});
test('ordered same-tick commands survive JSON and snapshots stay separate',()=>{
  const log=recordRun(22);
  log.push(0,0); log.push(7,2); log.push(7,1);
  const snapshot=log.snapshot();
  const read=readRun(JSON.parse(JSON.stringify(snapshot)));
  snapshot.commands[1][1]=9;
  read.at(7).shift();
  assert.deepEqual(read.at(7),[2,1]);
  assert.deepEqual(log.snapshot().commands[1],[7,2]);
  assert.deepEqual(read.at(6),[]);
  assert.throws(()=>log.push(3,1));
  assert.throws(()=>readRun({...snapshot,commands:[[1,'two']]}));
  assert.throws(()=>readRun({...snapshot,format:2}));
});
test('all quarter turns invert scaled, offset non-square bounds',()=>{
  const rect={left:30,top:10,width:240,height:80};
  for(const [angle,u,v] of [[0,.25,.75],[90,.25,.25],[180,.75,.25],[-90,.75,.75],[450,.25,.25]]){
    assert.deepEqual(canvasPoint({clientX:30+u*240,clientY:10+v*80},rect,400,200,angle),{x:100,y:150,inside:true});
  }
  const e={clientX:5,clientY:180};
  assert.equal(canvasPoint(e,{...rect,width:0},400,200),null);
  assert.deepEqual(canvasPoint(e,rect,400,200),{x:0,y:200,inside:false});
  assert.throws(()=>canvasPoint(e,rect,400,200,30));
});
function dispatch(element,type,id=1){
  element.dispatchEvent(Object.assign(new Event('pointer'+type),{pointerId:id,button:0,clientX:30,clientY:50}));
}
test('owner releases once and interruptions never commit the gesture',()=>{
  const el=Object.assign(new EventTarget(),{width:100,height:100,getBoundingClientRect:()=>({left:0,top:0,width:100,height:100})});
  const seen=[];
  const bind=bindPointer(el,{start:()=>seen.push('start'),cancel:()=>seen.push('cancel'),end:()=>seen.push('end')});
  dispatch(el,'down');dispatch(el,'down',2);dispatch(el,'up',2);dispatch(el,'cancel');dispatch(el,'up');
  dispatch(el,'down');el.dispatchEvent(Object.assign(new Event('lostpointercapture'),{pointerId:1}));
  dispatch(el,'down');dispatch(el,'up');dispatch(el,'down');bind.destroy();dispatch(el,'down');
  assert.deepEqual(seen,['start','cancel','start','cancel','start','end','start','cancel']);
});
function fakeRAF(){
  let serial=0;const queue=new Map();
  return {
    request(fn){queue.set(++serial,fn);return serial;},
    cancel(id){queue.delete(id);},
    frame(t){assert.equal(queue.size,1);const [[id,fn]]=queue; queue.delete(id);fn(t);},
    size(){return queue.size;}
  };
}
test('resume drops elapsed pause time and caps lag, step false stops before a second frame',()=>{
  const raf=fakeRAF(),ticks=[];
  let painted=0;
  const clock=fixedClock({...raf,maxSteps:3,step:t=>{ticks.push(t);return t!==4;},paint:t=>painted=t});
  clock.resume();clock.resume();raf.frame(0);raf.frame(1000);
  assert.equal(clock.tick,3);
  clock.pause();assert.equal(raf.size(),0);
  clock.resume();raf.frame(20000);assert.equal(clock.tick,3);raf.frame(20200);
  assert.deepEqual(ticks,[0,1,2,3,4]);assert.equal(painted,5);
  assert.equal(raf.size(),0);clock.reset();assert.equal(clock.tick,0);
});
test('identical replay for 30, 60 and 120 Hz presentations',()=>{
  const log=recordRun(112),route=course(seeded(112)).route;
  route.forEach((lane,i)=>log.push(i*interval,lane));
  const replay=readRun(log.snapshot());
  for(const rate of [30,60,120]){
    const raf=fakeRAF(), s=course(seeded(replay.seed));
    const clock=fixedClock({...raf,step:t=>cross(s,t,replay.at(t)[0]),paint(){}});
    clock.resume();
    for(let f=0;f<=rate*24;f++)raf.frame(f*1000/rate);
    assert.equal(clock.running,false);
    assert.equal(clock.tick,1440);
    assert.equal(s.caught,12);
  }
});
test('starter is current and contains no remote assets',()=>{
  execFileSync(process.execPath,[fileURLToPath(new URL('./sync-starter.mjs',import.meta.url)),'--check']);
  assert.doesNotMatch(source,/\b(?:src|href)\s*=|fetch\(|XMLHttpRequest|localStorage|https?:/);
});
const source=readFileSync(new URL('../starters/dusk-ferry/index.html',import.meta.url),'utf8');
test('standalone page boots, responds to taps, completes, replays and resets',async()=>{
  // A rendering spy keeps CI dependency-free. Optional native rendering exercises Canvas2D.
  const native=process.env.RENDER_NATIVE ? createRequire(import.meta.url)('@napi-rs/canvas') : null;
  const raf=fakeRAF(),elements={};
  function canvas() {
    const c=native?native.createCanvas(540,638):{width:540,height:638,getContext:()=>new Proxy({},{
      get:()=>()=>({addColorStop(){}})
    })};
    const target=new EventTarget();
    for(const k of ['addEventListener','removeEventListener','dispatchEvent']) c[k]=target[k].bind(target);
    c.getBoundingClientRect=()=>({left:0,top:0,width:270,height:319});
    c.focus=()=>{};
    return c;
  }
  const element=()=>({focus(){},setAttribute(){}});
  for(const [,id] of source.matchAll(/ id="(\w+)"/g))elements[id]=element();
  elements.sea=canvas();
  const choices=[element(),element(),element()];
  const document={getElementById:id=>elements[id],createElement:canvas,querySelectorAll:()=>choices,addEventListener(){}};
  const env={window:{addEventListener(){}},document,requestAnimationFrame:raf.request,cancelAnimationFrame:raf.cancel};
  const script=source.match(/<script>([\s\S]+)<\/script>/)[1];
  runInNewContext(script+'\nthis.inspect=()=>({phase,state,saved})',env);
  assert.equal(env.inspect().phase,'ready');
  elements.main.onclick();
  dispatch(elements.sea,'down');dispatch(elements.sea,'up');
  raf.frame(0);raf.frame(19);
  assert.equal(env.inspect().state.target,0);
  elements.pause.onclick();assert.equal(env.inspect().phase,'paused');
  elements.main.onclick();
  for(let i=0;i<200&&raf.size();i++){
    const s=env.inspect().state;
    choices[s.route[s.passed]].onclick();
    raf.frame(i*140);
  }
  assert.equal(env.inspect().phase,'done');assert.equal(env.inspect().state.caught,12);
  const score=elements.count.textContent;
  elements.watch.onclick();
  for(let i=0;i<200&&raf.size();i++)raf.frame(i*140);
  assert.equal(env.inspect().phase,'done');assert.equal(elements.count.textContent,score);
  elements.fresh.onclick();assert.equal(env.inspect().phase,'ready');assert.equal(env.inspect().saved,null);
});
