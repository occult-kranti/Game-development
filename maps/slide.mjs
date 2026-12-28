// projects/cinder/index.html#L317
export function slide(board,state,dx,dy){
 let [x,y,flames,walls]=state
 for(let j=0;j<14;j++){
  const cell=board[y+dy][x+dx]
  if(cell==='#')break
  if(cell==='X'&&walls<3)break
  if('AB'.includes(cell)){
   const bit=cell==='A'?1:2
   if(!(walls&bit)){
    const count=k=>(k&1)+((k&2)>>1)
    if(count(flames)<=count(walls))break
    x+=dx;y+=dy;walls|=bit;break
   }
  }
  x+=dx;y+=dy
  if('12'.includes(cell))flames|=Number(cell)
  if(cell==='X')break
 }
 return [x,y,flames,walls]
}
