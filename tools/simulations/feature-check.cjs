const fs=require('node:fs')
const runner=fs.readFileSync(__dirname+'/mobile-check.cjs','utf8')
 .split('const ledger=[]')[0].replace("doc.querySelector('#voice')?", "false?")
const test=new Function('require','__dirname',runner+'\nreturn test')(require,__dirname)
const checks={
 'quiet-field':()=>{
   cells[0].click()
   const index=[...seen].find(i=>counts[i]&&around(i).some(k=>!hazards.has(k)&&!seen.has(k)))
   assert(index!==undefined)
   const danger=around(index).filter(i=>hazards.has(i))
   danger.forEach(i=>act(i,'flag'))
   const next=frontier(index);assert(next.length)
   const before=new Set(seen)
   cells[index].click()
   assert(next.every(i=>seen.has(i)));assert(glove)
   seen=before;finished=false
   flags=new Set([...danger.slice(1),next[0]])
   cells[index].click();assert(!glove);assert(flags.has(danger[0]))
   flags.delete(danger[0]);cells[index].click();assert(finished)
   return ['Framed openings and two misflag penalties',{safe:next.length}]
 },
 'crate-yard':()=>{
   const steps=[]
   for(level=0;level<5;level++){
     start();let next=liveRoute();assert(next,"level "+level);let cost=next.cost
     assert(cost<=routes[level].length)
     for(let j=0;j<cost;j++){
       const route=liveRoute();eq(route.cost,cost-j);move(route.first)
     }
     assert(finished);steps.push(cost)
   }
   return ['Follow live shortest route at each step',{steps}]
 },
 'diya-lights':()=>{
   for(let i=0;i<tiles.length;i++){
     const forecast=previewLamp(i),start=board.filter(Boolean).length
     tiles[i].click();eq(board.filter(Boolean).length,start+forecast.gain-forecast.loss)
     $('undo').click()
   }
   return ['Lamp forecasts against actual outcomes',{presses:tiles.length}]
 },
 'paddle-duel':()=>{
   eq(returnGuide({x:169,y:200,vx:100,vy:0}),null)
   eq(returnGuide({x:169,y:200,vx:-100,vy:-200}),54)
   eq(returnGuide({x:169,y:200,vx:-100,vy:300}),454)
   return ['Rebound guide ignores outgoing balls and folds top and bottom',{cases:3}]
 },
 rang:()=>{
  let combos=0
  for(let i=0;i<=9;i++)for(let j=0;j<=9-i;j++){
    const target=[i,j,9-i-j],from=[3,3,3]
    let n=poursLeft(from,target)
    assert(Number.isInteger(n)&&n>=0)
    while(n){
      let best=false
      for(let k=0;k<3;k++)if(from[k]){
        let copy=from.slice();copy[k]--;copy[(k+1)%3]++
        if(poursLeft(copy,target)===n-1){from.splice(0,3,...copy);best=true;break}
      }
      assert(best);n--
    }
    eq(from.join(),target.join());combos++
  }
  return ['Reach all valid three-bowl distributions from neutral',{combos}]
 },
 ay:()=>{
  for(let i=0;i<100;i++){
    const old=edition.slice()
    nextDesk();eq(edition.length,5);assert(edition.every(c=>!old.includes(c)))
  }
  return ['No adjacent desk overlap',{editions:100}]
 },
 andolan:()=>{
   eq(reachable(board,0),false);eq(reachable(board,5),true)
   eq(reachable(light(board,pick),4),true)
   return ['First suggestion remains solvable',{ward:pick}]
 }
}
for(const [id,f] of Object.entries(checks)){
 try{console.log(id,test(id,0,f).evidence)}catch(e){console.error(id,e.stack);process.exitCode=1}
}
