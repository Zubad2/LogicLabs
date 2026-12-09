const fs=require("fs"),path=require("path"),assert=require("assert");
const code=["logic","analysis"].map(f=>fs.readFileSync(path.join(__dirname,"../js",f+".js"),"utf8").replace(/^const \$=.*$/m,"")).join("\n");
eval(code+`
for(const k of[2,3,4]){const vs=["A","B","C","D"].slice(0,k),all=rows(vs);
for(let f=1;f<2**all.length-1;f++){
const raw=all.map((v,i)=>f>>i&1?"("+vs.map(x=>(v[x]?"":"NOT ")+x).join(" AND ")+")":"").filter(Boolean).join(" OR ");
const a=parse(raw),b=parse(simplify(a));
all.forEach(v=>assert.strictEqual(ev(b,{A:0,B:0,C:0,D:0,...v}),ev(a,v)))}}
console.log("simplifier matches every truth table for 2 to 4 inputs")`)
