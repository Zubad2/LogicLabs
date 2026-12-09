const $=id=>document.getElementById(id);
const ABC=["A","B","C"],INVERTING=["NOT","NAND","NOR"];
const F={AND:(a,b)=>a&b,OR:(a,b)=>a|b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),XOR:(a,b)=>a^b,NOT:a=>1-a};
function parse(s){
const t=s.toUpperCase().replace(/^\s*[XQ]\s*=/,"").replace(/EOR/g,"XOR").match(/NAND|NOR|NOT|XOR|AND|OR|[A-D()]|\S/g)||[];
let i=0;
const lv=[["OR","NOR"],["XOR"],["AND","NAND"]];
function bin(l){if(l>2)return un();let n=bin(l+1);while(lv[l].includes(t[i])){const o=t[i++];n=[o,n,bin(l+1)]}return n}
function un(){const k=t[i++];if(k==="NOT")return["NOT",un()];if(k==="("){const n=bin(0);if(t[i++]!==")")throw Error("Add a closing bracket.");return n}if(/^[A-D]$/.test(k))return k;throw Error("Expected an input A to D, NOT or a bracket.")}
const n=bin(0);if(i<t.length)throw Error("Unexpected "+t[i]+" in the expression.");return n}
const ev=(n,v)=>typeof n==="string"?v[n]:F[n[0]](...n.slice(1).map(c=>ev(c,v)));
const str=(n,top)=>typeof n==="string"?n:n[0]==="NOT"?"NOT "+str(n[1]):(top?"":"(")+str(n[1])+" "+n[0]+" "+str(n[2])+(top?"":")");
const vars=n=>[...new Set(str(n).match(/\b[A-D]\b/g))].sort();
const rows=vs=>[...Array(2**vs.length)].map((_,i)=>Object.fromEntries(vs.map((x,j)=>[x,i>>(vs.length-1-j)&1])));
const subs=n=>typeof n==="string"?[]:[...n.slice(1).flatMap(subs),n];
const count=n=>subs(n).length;
function table(n,cur){
const vs=vars(n),cols=[...new Map(subs(n).map(s=>[str(s,1),s])).values()];
return"<table><tr>"+vs.map(x=>`<th>${x}</th>`).join("")+cols.map((c,i)=>`<th>${i===cols.length-1?"X = ":""}${str(c,1)}</th>`).join("")+"</tr>"+rows(vs).map(r=>`<tr class="${cur&&vs.every(x=>r[x]===cur[x])?"cur":""}">`+vs.map(x=>`<td>${r[x]}</td>`).join("")+cols.map(c=>`<td>${ev(c,r)}</td>`).join("")+"</tr>").join("")+"</table>"}
