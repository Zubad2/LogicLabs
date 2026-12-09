const GATES=["NOT","AND","OR","NAND","NOR","XOR"];
let gate="AND";const gv={A:0,B:0};
let scene,cam,ren,model,lamps={},dist=15;
try{
scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(40,2,.1,100);
ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(devicePixelRatio);$("three").append(ren.domElement);
scene.add(new THREE.HemisphereLight(0xffffff,0x556677,.9));
const l=new THREE.DirectionalLight(0xffffff,.5);l.position.set(4,6,8);scene.add(l);
let rx=.35,ry=-.4,drag;
const el=$("three");
el.onpointerdown=e=>{drag=e;el.setPointerCapture(e.pointerId)};
el.onpointerup=el.onpointercancel=()=>drag=null;
el.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-drag.clientX)/120;rx+=(e.clientY-drag.clientY)/120;drag=e;draw()};
el.onwheel=e=>{e.preventDefault();dist=Math.min(25,Math.max(8,dist+e.deltaY/100));draw()};
new ResizeObserver(()=>draw()).observe(el);
var draw=()=>{const w=el.clientWidth;if(!w||!model)return;ren.setSize(w,340);cam.aspect=w/340;cam.updateProjectionMatrix();cam.position.z=dist*Math.max(1,1.6/cam.aspect);model.rotation.set(rx,ry,0);ren.render(scene,cam)}
}catch{scene=null;$("three").textContent="The 3D view could not load on this device. The switches and truth table still work."}
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:.2});
function add(geo,c,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);model.add(m);return m}
function rod(x1,x2,y){const m=add(new THREE.CylinderGeometry(.12,.12,x2-x1,16),0x9aa4ad,(x1+x2)/2,y);m.rotation.z=Math.PI/2;return m}
function label(t,x,y){const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");g.font="bold 44px Verdana";g.textAlign="center";g.fillText(t,32,48);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.position.set(x,y,0);model.add(s)}
function build(){
if(!scene)return;
if(model){model.traverse(o=>{o.geometry&&o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}});scene.remove(model)}
model=new THREE.Group();scene.add(model);lamps={};
const s=new THREE.Shape(),k=.1,ox=-2.4;
if(gate.includes("AND")){s.moveTo(0,-2);s.lineTo(2.5,-2);s.absarc(2.5,0,2,-Math.PI/2,Math.PI/2);s.lineTo(0,2)}
else if(gate==="NOT"){s.moveTo(0,-1.8);s.lineTo(4,0);s.lineTo(0,1.8)}
else{s.moveTo(0,-2);s.quadraticCurveTo(3,-2,48*k,0);s.quadraticCurveTo(3,2,0,2);s.quadraticCurveTo(1.2,0,0,-2)}
add(new THREE.ExtrudeGeometry(s,{depth:1,bevelThickness:.2,bevelSize:.12,bevelSegments:4,curveSegments:40}),0x2f7fb8,ox,0,-.5);
if(gate==="XOR")add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.6,-2,0),new THREE.Vector3(.6,0,0),new THREE.Vector3(-.6,2,0)),40,.18,12),0x2f7fb8,ox);
let end=ox+SH[gate][1]*k;
if(INVERTING.includes(gate)){add(new THREE.SphereGeometry(.45,32,24),0xdfe6ec,end+.45);end+=.9}
const names=gate==="NOT"?["A"]:["A","B"];
names.forEach((n,i)=>{const y=names.length>1?(i?-1:1):0;rod(-5,ox+(gate.includes("OR")?.5:0),y);lamps[n]=add(new THREE.SphereGeometry(.42,24,18),0,-5,y);label(n,-5,y+.9)});
rod(end,5,0);lamps.X=add(new THREE.SphereGeometry(.55,24,18),0,5.2);label("X",5.2,1.1)}
function gateUI(){
const names=gate==="NOT"?["A"]:["A","B"],n=gate==="NOT"?["NOT","A"]:[gate,"A","B"];
Object.entries(lamps).forEach(([key,m])=>m.material.color.set((key==="X"?ev(n,gv):gv[key])?0xffc400:0x39444d));
switches($("sw"),names,gv,gateUI);
$("sw").append("Output X = "+ev(n,gv));
$("gname").textContent=gate+" gate: X = "+str(n,1);
$("gdesc").textContent=describe(n);
$("gsym").innerHTML=diagram(n);
$("gtab").innerHTML=table(n,gv);
[...$("pick").children].forEach(b=>b.className=b.textContent===gate?"on":"");if(scene)draw()}
GATES.forEach(x=>{const b=document.createElement("button");b.innerHTML=`<img src="graphics/gates/${x.toLowerCase()}.svg" alt="">${x}`;b.onclick=()=>{gate=x;build();gateUI()};$("pick").append(b)});
build();gateUI();
