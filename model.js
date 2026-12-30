/* Standalone illustrative regression tree; not an operational CRIS model. */
(function(root){
  function parseCSV(csv){
    const lines=csv.trim().split(/\r?\n/);
    const expected='SOURCE,STATION,ZONE,WAGON_CAT,EXAM_CLEAN,EXAM_SEVERITY,RAKES,ARVL-DSPT_min';
    if(lines.shift()!==expected)throw Error('Unexpected demo CSV header');
    return lines.map(line=>{
      const [source,station,zone,wagon,exam,severity,rakes,minutes]=line.split(',');
      const values=[severity,rakes,minutes].map(Number);
      if(source!=='SYNTHETIC'||!/^SYN\d+$/.test(station)||!/^SYN-[A-Z]$/.test(zone)||!/^SYN-[A-Z]$/.test(wagon)||!['C','I'].includes(exam)||values.some(x=>!Number.isFinite(x)||x<0))throw Error('Only validated synthetic records are allowed');
      return {source,station,zone,wagon,exam,severity:values[0],rakes:values[1],minutes:values[2]};
    });
  }
  const mean=a=>a.reduce((s,x)=>s+x.minutes,0)/a.length;
  const loss=a=>{const m=mean(a);return a.reduce((s,x)=>s+(x.minutes-m)**2,0)};
  function train(rows,depth=0){
    const value=mean(rows);if(depth>=3||rows.length<4)return {value};
    let best=null,bestLoss=loss(rows);
    for(const feature of ['rakes','severity']){
      const xs=[...new Set(rows.map(x=>x[feature]))].sort((a,b)=>a-b);
      for(let i=0;i<xs.length-1;i++){
        const threshold=(xs[i]+xs[i+1])/2;
        const l=rows.filter(x=>x[feature]<=threshold),r=rows.filter(x=>x[feature]>threshold);
        if(l.length<2||r.length<2)continue;
        const error=loss(l)+loss(r);
        if(error<bestLoss-1e-9){bestLoss=error;best={feature,threshold,l,r}}
      }
    }
    return best?{value,feature:best.feature,threshold:best.threshold,left:train(best.l,depth+1),right:train(best.r,depth+1)}:{value};
  }
  function predict(tree,x){
    if(!Number.isInteger(x.rakes)||x.rakes<1||x.rakes>30||![2,6].includes(x.severity))throw Error('Choose a valid rake count and examination type.');
    while(tree.feature)tree=x[tree.feature]<=tree.threshold?tree.left:tree.right;
    return tree.value;
  }
  function summarize(rows){
    return {count:rows.length,stations:new Set(rows.map(x=>x.station)).size,average:rows.length?mean(rows):0,maximum:rows.length?Math.max(...rows.map(x=>x.minutes)):0};
  }
  const api={parseCSV,train,predict,summarize};
  if(typeof module!=='undefined')module.exports=api;else root.DemoModel=api;
})(globalThis);
