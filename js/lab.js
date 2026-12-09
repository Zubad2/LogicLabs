let tree;const lv={A:0,B:0,C:0,D:0};
function labUI(){switches($("lsw"),vars(tree),lv,labUI);$("ldia").innerHTML=diagram(tree,lv);$("ltab").innerHTML=table(tree,lv);$("simple").textContent=`Simplest sum of products: X = ${simplify(tree)}. Your circuit uses ${count(tree)} gates over ${depth(tree)} levels.`}
$("go").onclick=()=>{try{const n=parse($("expr").value);if(typeof n==="string")throw Error("Add at least one gate.");tree=n;$("err").textContent="";labUI()}catch(e){$("err").textContent=e.message}};
$("expr").onkeydown=e=>{if(e.key==="Enter")$("go").click()};
$("go").click();
