const pick=a=>a[Math.random()*a.length|0];
function randomTree(size){
if(!size)return pick(ABC);
if(size>1&&Math.random()<.15)return["NOT",randomTree(size-1)];
const left=Math.random()*size|0;
return[pick(["AND","OR","NAND","NOR","XOR"]),randomTree(left),randomTree(size-1-left)]}
const depends=n=>ABC.every(x=>rows(ABC).some(v=>ev(n,v)!==ev(n,{...v,[x]:1-v[x]})));
function difficulty(n){
const on=minterms(n,ABC);
return 3*depth(n)+2*count(n)+4*primes(on).length-3*Math.abs(on.length-4)}
function hardQuestion(index){
let best,top=-Infinity;
for(let i=0;i<600;i++){const n=randomTree(4+(Math.random()*3|0));if(!depends(n))continue;const d=difficulty(n);if(d>top){top=d;best=n}}
const e=str(best,1);
if(index%2)return["Generated truth table",`Complete the truth table for X = ${e}.`,e,1];
const on=minterms(best,ABC);
return["Generated expression",`X is 1 only for these values of ABC: ${on.join(", ")}. Write an expression for X.`,e,0]}
