// Test-only Node harness. Uses installed jsdom and @napi-rs/canvas, never a network connection.
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const dep=require
const {JSDOM}=dep('jsdom')
const {createCanvas}=dep('@napi-rs/canvas')
function setup(id,seed=3,phone){
 const html=fs.readFileSync(path.resolve(__dirname,'../../projects',id,'index.html'),'utf8')
 const w=new JSDOM(html,{runScripts:'outside-only'}).window,d=w.document
 assert.equal(w.location.origin,'null')
 assert.equal(d.querySelectorAll('[src],[href],form,iframe,object,embed,audio,video').length,0)
 assert.equal(d.querySelectorAll('script').length,1)
 assert.doesNotMatch(html,/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|getUserMedia|WebSocket|AudioContext|postMessage|serviceWorker)\b/)
 const cv=d.querySelector('canvas'),screen=createCanvas(cv.width,cv.height)
 w.OffscreenCanvas=class {constructor(width,height){return createCanvas(width,height)}}
 cv.getContext=()=>screen.getContext('2d');cv.getBoundingClientRect=()=>({left:0,top:0,width:cv.width,height:cv.height})
 let next
 w.requestAnimationFrame=f=>{next=f}
 w.Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 if(phone){
  Object.defineProperty(w,'innerWidth',{get:()=>phone.width})
  Object.defineProperty(w,'innerHeight',{get:()=>phone.height})
  w.matchMedia=query=>({get matches(){return query.includes('reduced-motion')?phone.calm:phone.width<=900&&phone.height>=phone.width},addEventListener(){}})
 }
 const script=d.querySelector('script').textContent
 w.eval(script+'\n; window.run=s=>eval(s);')
 const run=s=>w.run(s),fire=(key)=>{for(const type of ['keydown','keyup'])cv.dispatchEvent(new w.KeyboardEvent(type,{bubbles:true,key}))}
 const touch=(x,y)=>{for(const type of ['pointerdown','pointerup'])cv.dispatchEvent(new w.MouseEvent(type,{bubbles:true,clientX:x,clientY:y,button:0}))}
 const click=s=>d.getElementById(s).click()
 const tick=n=>{for(let i=0;i<n;i++)next(run('last')+1000/60)}
 return {run,fire,touch,click,tick,w,d,screen}
}
module.exports={setup,assert,createCanvas}
