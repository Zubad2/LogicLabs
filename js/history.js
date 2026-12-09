let historyLoaded=false;
function loadHistory(){
if(historyLoaded)return;
historyLoaded=true;
HISTORY.forEach(([page,title,text])=>{
const d=document.createElement("div");d.className="box hist";
d.innerHTML=`<img alt="${title}"><div><h2>${title}</h2><p>${text}</p><a href="https://en.wikipedia.org/wiki/${page}" target="_blank" rel="noopener">Image and article: Wikipedia</a></div>`;
$("hlist").append(d);
const img=d.querySelector("img");
fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+page).then(r=>r.json()).then(j=>{if(j.thumbnail)img.src=j.thumbnail.source;else img.remove()}).catch(()=>img.alt="Image needs an internet connection")});}
