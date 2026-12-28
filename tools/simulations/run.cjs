const {execFileSync}=require('node:child_process')
const {readFileSync,readdirSync}=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
for(const task of ['mobile-test','mobile-check','feature-check','mobile']){
  execFileSync(process.execPath,[path.join(__dirname,task+'.cjs')],{cwd:__dirname,stdio:'inherit'})
}
const rows=['early','recent','portfolio'].flatMap(name=>JSON.parse(readFileSync(path.join(__dirname,name+'-report.json'))))
const expected=readdirSync(path.resolve(__dirname,'../../projects'),{withFileTypes:true}).filter(f=>f.isDirectory())
assert.equal(rows.length,350)
assert.equal(expected.length,35)
for(const {name} of expected){
 const attempts=rows.filter(r=>r.id===name)
 assert.deepEqual(attempts.map(r=>r.round).sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10],name)
 assert.ok(attempts.every(r=>r.status==='pass'),name)
}
console.log('All 35 editions passed 10 checks each and all seven focused mechanics passed.')
