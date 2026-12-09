const OR="M0-20Q30-20 48 0Q30 20 0 20Q12 0 0-20Z";
const AND="M0-20H25A20 20 0 0 1 25 20H0Z";
const SH={AND:[AND,45],NAND:[AND,45],OR:[OR,48],NOR:[OR,48],XOR:[OR,48],NOT:["M0-18L40 0L0 18Z",40]};
function diagram(n,v){
let y=0,out="",wires="";
const col=b=>v?(b?"#c62828":"#607d8b"):"#1d2730";
function place(n){
if(typeof n==="string"){const py=y+=50;out+=`<text x="8" y="${py+5}">${n}${v?" = "+v[n]:""}</text>`;return[65,py]}
const kids=n.slice(1).map(place),x=100+(depth(n)-1)*100,py=kids.reduce((s,k)=>s+k[1],0)/kids.length;
kids.forEach((k,i)=>{const ty=py+(kids.length>1?(i?10:-10):0),mx=x-18-i*8;wires+=`<path d="M${k[0]} ${k[1]}H${mx}V${ty}H${x+8}" fill="none" stroke="${col(v&&ev(n[i+1],v))}" stroke-width="2"/>`});
const[p,w]=SH[n[0]],bub=INVERTING.includes(n[0]);
out+=`<g transform="translate(${x} ${py})" fill="#fdf3c4" stroke="#1d2730" stroke-width="2"><path d="${p}"/>${n[0]==="XOR"?'<path d="M-6-20Q6 0-6 20" fill="none"/>':""}${bub?`<circle cx="${w+5}" r="5"/>`:""}</g>`;
return[x+w+(bub?10:0),py]}
const e=place(n),W=170+depth(n)*100;
wires+=`<path d="M${e[0]} ${e[1]}h30" stroke="${col(v&&ev(n,v))}" stroke-width="2"/>`;
return`<svg width="${W}" height="${y+40}" viewBox="0 0 ${W} ${y+40}">${wires}${out}<text x="${e[0]+34}" y="${e[1]+5}">X${v?" = "+ev(n,v):""}</text></svg>`}
function switches(el,vs,v,fn){el.innerHTML="";vs.forEach(x=>{const b=document.createElement("button");b.textContent=x+" = "+v[x];b.className=v[x]?"hi":"";b.onclick=()=>{v[x]^=1;fn()};el.append(b)})}
