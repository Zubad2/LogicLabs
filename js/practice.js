let qi=0;const solved=new Set();
function question(i){
qi=(i+Q.length)%Q.length;const[t,text,e,tab]=Q[qi];$("qsel").value=qi;$("res").textContent="";
$("q").innerHTML=`<h2>${qi+1}. ${t}</h2><p>${text}</p>`+(tab?`<p>Tap each button to set X.</p><table><tr><th>A<th>B<th>C<th>X</tr>${rows(ABC).map(v=>`<tr><td>${v.A}<td>${v.B}<td>${v.C}<td><button class="c">set</button></tr>`).join("")}</table>`:'<p>Any expression with the same behaviour is accepted. X = <input type="text" id="a" aria-label="Your expression"></p>');
document.querySelectorAll(".c").forEach(b=>b.onclick=()=>b.textContent=b.textContent==="0"?"1":"0")}
$("check").onclick=()=>{const[,,e,tab]=Q[qi],n=parse(e);try{
let ok;if(tab){const w=rows(ABC).map(v=>String(ev(n,v)));ok=[...document.querySelectorAll(".c")].every((b,i)=>b.textContent===w[i])}else{const m=parse($("a").value);ok=rows(["A","B","C","D"]).every(v=>ev(m,v)===ev(n,v))}
if(ok)solved.add(qi);$("res").textContent=ok?"Correct.":"Not yet. Check one condition at a time."}catch(x){$("res").textContent=x.message}
$("score").textContent="Solved: "+solved.size+"/"+Q.length};
$("show").onclick=()=>{const[,,e,tab]=Q[qi];$("res").innerHTML=tab?table(parse(e)):"One answer: X = "+e};
Q.forEach((q,i)=>$("qsel").add(new Option(`${i+1}. ${q[0]}`,i)));
$("qsel").onchange=e=>question(+e.target.value);
$("prev").onclick=()=>question(qi-1);
$("next").onclick=()=>question(qi+1);
$("rand").onclick=()=>question(Math.random()*Q.length|0);
question(0);
$("q").onkeydown=e=>{if(e.key==="Enter"&&e.target.id==="a")$("check").click()};

$("gen").onclick=()=>{Q.push(hardQuestion(Q.length));$("qsel").add(new Option(`${Q.length}. ${Q[Q.length-1][0]}`,Q.length-1));question(Q.length-1)};
