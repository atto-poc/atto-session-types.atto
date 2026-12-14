// Independent finite reference model, not compiler or actor-runtime evidence.
function verify(){
  const actions=[[-1,0],[0,0],[1,1],[0,2],[0,3],[1,0],[1,2],[0,1]];
  const valid=[[0,0],[1,1],[0,2]];
  const step=(p,[r,m],mutant)=>p<3&&(valid[p][0]===r&&valid[p][1]===m||mutant&&p===0&&r===1&&m===1)?p+1:p;
  function explore(mutant){
    const q=[{p:0,history:[],accepted:[]}],seen=new Set(["0:[]"]);let edges=0;
    for(let i=0;i<q.length;i++){
      const {p,history,accepted}=q[i];
      for(const a of actions){
        edges++;const next=step(p,a,mutant),seq=next===p?accepted:[...accepted,a],trace=[...history,a];
        if(next<0||next>3||seq.length!==next||seq.some((v,j)=>JSON.stringify(v)!==JSON.stringify(valid[j])))return {counterexample:trace,edges};
        const key=next+":"+JSON.stringify(seq);
        if(!seen.has(key)){seen.add(key);q.push({p:next,history:trace,accepted:seq});}
      }
    }
    if(q.length!==4||!q.some(s=>s.p===3))throw Error("missing states or terminal");
    return {states:q.length,edges};
  }
  const good=explore(false),bad=explore(true);
  if(good.counterexample||!bad.counterexample||bad.counterexample.length!==1)throw Error("session safety or mutant coverage");
  return {good,bad};
}
console.log(JSON.stringify(verify()));
