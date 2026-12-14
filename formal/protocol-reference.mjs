// Independent finite reference model; not compiler/runtime evidence.
function verify(){
  // Full finite role/message product; correct transition checked against a separate table.
  const actions=[];for(let r=-1;r<=2;r++)for(let m=-1;m<=3;m++)actions.push([r,m]);
  const valid=[[0,0],[1,1],[0,2]];
  const step=(p,[r,m])=>p===0&&r===0&&m===0?1:p===1&&r===1&&m===1?2:p===2&&r===0&&m===2?3:p;
  const oracle=(p,[r,m])=>p<3&&valid[p][0]===r&&valid[p][1]===m?p+1:p;
  let edges=0;const witnesses=[0,0,0];
  for(let p=0;p<=3;p++)for(const a of actions){
    const [r,m]=a,next=step(p,a);
    if(next!==oracle(p,a)||next<p||next>p+1||next>3)throw Error("transition");
    const mutants=[p===0&&r===1&&m===1?1:next,p===1&&m===1?2:next,p===3&&r===0&&m===2?0:next];
    mutants.forEach((v,i)=>{if(v!==next)witnesses[i]++;});edges++;
  }
  let histories=0,steps=0;
  for(const a of actions)for(const b of actions)for(const c of actions){
    let p=0,accepted=[];for(const x of [a,b,c]){const n=step(p,x);if(n!==p)accepted.push(x);if(n!==accepted.length||accepted.some((v,i)=>v[0]!==valid[i][0]||v[1]!==valid[i][1]))throw Error("invalid prefix");p=n;steps++;}
    histories++;
  }
  if(edges!==80||histories!==8000||steps!==24000||witnesses.some(n=>!n))throw Error("coverage");
  return {edges,histories,steps,witnesses};
}
console.log(JSON.stringify(verify()));
