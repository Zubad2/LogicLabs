const TABS={gates:"3D gates",lab:"Circuit lab",practice:"Questions",notes:"Notes",history:"History"};
function showTab(id){
if(id==="history")loadHistory();
document.querySelectorAll("section").forEach(s=>s.className=s.id===id?"show":"");[...$("nav").children].forEach(b=>b.className=b.dataset.id===id?"on":"")}
Object.entries(TABS).forEach(([id,t])=>{const b=document.createElement("button");b.innerHTML=`<img src="graphics/icons/${id}.svg" alt="">${t}`;b.dataset.id=id;b.onclick=()=>showTab(id);$("nav").append(b)});
const seen=document.cookie.includes("seenHistory=1");
document.cookie="seenHistory=1; max-age=34560000; path="+location.pathname.replace(/[^/]*$/,"")+"; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");
showTab(seen?"gates":"history");
document.querySelector("nav .on").scrollIntoView({block:"nearest",inline:"nearest"});
