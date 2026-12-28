// Run from HQ with Node 18+. An optional argument overrides the projects path.
import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve,dirname} from 'node:path'
import assert from 'node:assert/strict'
import {slide} from './slide.mjs'
const base=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const read=p=>readFileSync(resolve(base,p),'utf8')
const source=k=>read(resolve(process.argv[2]||resolve(base,'projects'),k,'index.html'))
const maps=JSON.parse(read('maps/layouts.json'))
const raw=(key,id)=>JSON.parse(source(id).match(new RegExp('const '+key+'=(\\[\\n[\\s\\S]*?\\n\\]|\\[[^\\n]*\\])\\n'))[1].replace(/([,-])\.(\d)/g,'$10.$2').replaceAll("'",'"'))
for(const [id,layout] of Object.entries(maps)){
 const html=source(id)
 assert.deepEqual(layout.size,html.match(/W=(\d+),H=(\d+)/).slice(1).map(Number))
 assert.equal(layout.source.split('#')[0],'projects/'+id+'/index.html')
}
assert(source('cinder').includes(slide.toString()))
assert.deepEqual(maps.cinder.levels.map(x=>[x.par,x.rows]),raw('levels','cinder'))
assert.deepEqual(maps.afterglow.fields.map(x=>[x.columns,x.rows,x.route]),raw('maps','afterglow'))
assert.deepEqual(maps.cue.circuits.map(x=>[x.title,x.start,x.rings,x.pocket,x.bumpers]),raw('maps','cue'))
assert.deepEqual(maps.cue2.racks.map(x=>[x.pocket,...x.ball8,x.cut,x.distance]),raw('positions','cue2'))
// Breadth-first search over tile position and two two-bit inventories.
function shortest(rows){
 const queue=[[[1,7,0,0],'']], seen=new Set()
 for(const [state,path] of queue){
  if(seen.has(state.join()))continue
  seen.add(state.join())
  if(rows[state[1]][state[0]]==='X')return path
  for(const [dx,dy,d] of [[1,0,'R'],[-1,0,'L'],[0,1,'D'],[0,-1,'U']]){
   const next=slide(rows,state,dx,dy)
   if(!seen.has(next.join()))queue.push([next,path+d])
  }
 }
}
for(const {par,rows} of maps.cinder.levels){
 assert.equal(rows.length,9)
 assert(rows.every(r=>r.length===13&&r[0]==='#'&&r.at(-1)==='#'))
 assert.equal(rows[7][1],'S')
 const p=shortest(rows)
 assert.equal(p.length,par)
 console.log('Court',par,'slides',p)
}
for(const {columns:n,rows,route} of maps.afterglow.fields){
 assert.equal(new Set(route).size,route.length)
 route.forEach((k,i)=>{
  const last=route[i-1]
  assert(k>=0&&k<n*rows)
  if(i)assert.equal(Math.abs(k%n-last%n)+Math.abs(Math.floor(k/n)-Math.floor(last/n)),1)
 })
}
const [l,r,t,b]=maps.cue.bounds
for(const {start,rings,pocket,bumpers} of maps.cue.circuits){
 for(const [x,y] of [start,...rings,pocket]){
  assert(x>=l&&x<=r&&y>=t&&y<=b)
  assert(bumpers.every(([a,c,d])=>Math.hypot(a-x,c-y)>d+maps.cue.radius))
 }
}
for(const {pocket,ball8:[x,y],cut,distance} of maps.cue2.racks){
 const [px,py]=maps.cue2.pockets[pocket]
 const a=Math.atan2(py-y,px-x)
 const bx=x-30*Math.cos(a)-distance*Math.cos(a+cut)
 const by=y-30*Math.sin(a)-distance*Math.sin(a+cut)
 assert(bx>51&&bx<909&&by>51&&by<465)
}
assert.deepEqual(maps.earth.lanes,JSON.parse(source('earth').match(/lanes=(\[.*?\])/)[1]))
assert(source('conf').includes('center=['+maps.conf.center+'],radius='+maps.conf.radius))
assert(source('mudra').includes('spells='+JSON.stringify(maps.mudra.spells)))
assert.deepEqual(maps.mudra.centers,[[156,246],[400,246],[644,246]])
assert.equal(maps['yuga-arena'].lamps.length,8)
for(const [x,y] of maps['yuga-arena'].lamps)assert(Math.abs(((x-480)/352)**2+((y-285)/203)**2-1)<1e-8)
const colors=JSON.parse(read('elements/tokens.json')),css=read('elements/themes.css')
for(const [id,theme] of Object.entries(colors)){
 for(const [token,entry] of Object.entries(theme)){
  const {components,alpha}=entry.$value
  const hex='#'+[...components,...(alpha===1?[]:[alpha])].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')
  assert(source(id).includes('--'+token+':'+hex))
  assert(css.includes('--world-'+token+':'+hex))
 }
}
const shapes=source('yuga').match(/const shapes=(.*)\n/)[1].slice(2,-2).split("','")
for(const [i,name] of ['sun','rain','leaf','stone'].entries()){
 const body=read('elements/'+name+'.svg')
 assert(body.includes(shapes[i].replace('currentColor',['#ffbe55','#7fd9ff','#96e6b7','#e8b5ff'][i])))
}
const total=['structures','maps','elements','figma'].map(dir=>readdirSync(resolve(base,dir)).filter(s=>s.endsWith('.svg')).length)
assert.deepEqual(total,[7,14,9,1])
console.log('Verified 8 layout families, 9 par lengths, 3 continuous paths, 60 colour tokens, 4 icons and 31 SVG files.')
