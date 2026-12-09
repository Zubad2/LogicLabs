const depth=n=>typeof n==="string"?0:1+Math.max(...n.slice(1).map(depth));
const bits=(v,vs)=>vs.map(x=>v[x]).join("");
const covers=(p,m)=>[...p].every((c,i)=>c==="-"||c===m[i]);
const minterms=(n,vs)=>rows(vs).filter(v=>ev(n,v)).map(v=>bits(v,vs));
function primes(ms){
let cur=new Set(ms);const out=new Set();
while(cur.size){const list=[...cur],next=new Set(),used=new Set();
list.forEach((a,i)=>list.slice(i+1).forEach(b=>{const d=[...a].map((c,k)=>c!==b[k]?k:-1).filter(k=>k>=0);
if(d.length===1&&a[d[0]]!=="-"&&b[d[0]]!=="-"){next.add(a.slice(0,d[0])+"-"+a.slice(d[0]+1));used.add(a);used.add(b)}}));
list.forEach(a=>used.has(a)||out.add(a));cur=next}
return[...out]}
function cover(ms,ps){
let best=null,score=Infinity;
(function search(left,chosen,cost){
if(cost>=score)return;
if(!left.length){best=chosen;score=cost;return}
ps.filter(p=>covers(p,left[0])).forEach(p=>search(left.filter(m=>!covers(p,m)),[...chosen,p],cost+100+p.replace(/-/g,"").length))
})(ms,[],0);
return best}
function simplify(n){
const vs=vars(n),ms=minterms(n,vs);
if(!ms.length)return"0";
if(ms.length===2**vs.length)return"1";
const terms=cover(ms,primes(ms)).map(p=>[...p].map((c,i)=>c==="-"?"":(c==="0"?"NOT ":"")+vs[i]).filter(Boolean));
return terms.map(t=>t.length>1&&terms.length>1?"("+t.join(" AND ")+")":t.join(" AND ")).join(" OR ")}
function describe(n){
const vs=vars(n),all=rows(vs),on=all.filter(v=>ev(n,v)),few=on.length<=all.length/2?1:0;
return`X is ${few} when `+all.filter(v=>ev(n,v)===few).map(v=>vs.map(x=>`${x} = ${v[x]}`).join(" and ")).join(", or when ")+`. Otherwise X is ${1-few}.`}
