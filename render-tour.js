import {PanoramaViewer, DEG} from './panorama.js';
const $=id=>document.getElementById(id);
// These panoramas were regenerated from the reference model's exact spherical camera views,
// not from independently imagined rooms. Link angles are calibrated to their visible doorways.
// All map camera points and plan geometry are unchanged from the approved reference layout.
const ROOMS={
 living:{label:'Living room',file:'living',thumb:'arch',pos:[-.8,-.25],yaw:65,worldOffset:0,links:[['entry',-139,-19],['dining',105,-18],['passage',22,-18],['pooja',49,-18]]},
 dining:{label:'Dining room',file:'dining',thumb:'dining',pos:[2.79,.50],yaw:85,worldOffset:0,links:[['living',-101,-29],['kitchen',154,-28]]},
 kitchen:{label:'Kitchen',file:'kitchen',thumb:'kitchen',pos:[3.57,2.56],yaw:175,worldOffset:0,links:[['dining',-10,-37]]},
 passage:{label:'Rear passage',file:'passage',thumb:'hall',pos:[.32,-2.89],yaw:0,worldOffset:0,links:[['living',179,-35],['master',84,-34],['west',-94,-34],['common',-17,-34]]},
 master:{label:'Master bedroom',file:'master',thumb:'bedroom-one',pos:[3.45,-3.86],yaw:83,worldOffset:0,links:[['passage',-115,-23],['attached',-179,-26]]},
 west:{label:'West bedroom',file:'west',thumb:'bedroom-two',pos:[-1.18,-3.72],yaw:-38,worldOffset:0,links:[['passage',130,-30]]},
 common:{label:'Common bathroom',file:'common',thumb:'bath-two',pos:[.30,-4.45],yaw:15,worldOffset:0,links:[['passage',179,-35]]},
 attached:{label:'Attached bathroom',file:'attached',thumb:'bath-one',pos:[3.70,-1.71],yaw:100,worldOffset:0,links:[['master',-45,-35]]},
 pooja:{label:'Pooja alcove',file:'pooja',thumb:'alcove',pos:[1.88,-1.71],yaw:88,worldOffset:0,links:[['living',-99,-36]]},
 entry:{label:'Entrance',file:'entry',thumb:'entry',pos:[-3.55,1.42],yaw:90,worldOffset:0,links:[['living',92,-33],['parking',179,-33]]},
 parking:{label:'Ground-floor parking',file:'parking',thumb:'parking',pos:null,yaw:-12,worldOffset:0,links:[['entry',-12,-18]]}
};
const order=['entry','living','dining','kitchen','pooja','passage','master','west','common','attached','parking'];
const params=new URLSearchParams(location.hash.slice(1));
const initialRoom=ROOMS[params.get('room')]?params.get('room'):'living';
let condition=params.get('condition')==='before'?'before':'after';
let current='',requestedRoom=initialRoom,pending=0;
function panoramaSrc(key,mode){
 const src=mode==='before'?'before-photo/'+ROOMS[key].file+'.webp':key==='parking'?'assets/panorama-parking.webp':'geometry-photo/'+ROOMS[key].file+'.webp';
 return ['entry','pooja','common'].includes(key)?src+'?v=8':src;
}
function updateConditionUI(){
 document.body.dataset.condition=condition;
 for(const mode of ['before','after']){
  const b=$(mode+'Mode');b.classList.toggle('active',mode===condition);b.setAttribute('aria-pressed',String(mode===condition));
 }
 $('conditionLabel').textContent=condition==='before'?'BEFORE RENOVATION':'RENOVATED VIEW';
 $('panorama').setAttribute('aria-label','Drag to look around the '+(condition==='before'?'original-condition':'renovated')+' room');
 for(const k of order){const i=buttons[k].querySelector('img'),src='assets/'+ROOMS[k].thumb+(condition==='before'?'-before':'-thumb')+'.webp';if(i.getAttribute('src')!==src)i.src=src;}
}
function setCondition(mode){
 if(mode===condition)return;
 condition=mode;openRoom(requestedRoom||current||initialRoom,null,true);
}
const viewer=new PanoramaViewer($('panorama'),updateView);
const canvas=viewer.canvas;
const buttons={};
for(const key of order){
 const r=ROOMS[key],b=document.createElement('button');b.className='room-button';b.innerHTML='<img loading="lazy" alt="" src="assets/'+r.thumb+'-thumb.webp"><span>'+r.label+'</span><i></i>';
 b.addEventListener('click',()=>openRoom(key));$('roomList').append(b);buttons[key]=b;
 const opt=document.createElement('option');opt.value=key;opt.textContent=r.label;$('roomSelect').append(opt);
}
$('roomSelect').addEventListener('change',()=>openRoom($('roomSelect').value));
function hotspotAngles(r,link){return [link[1],link[2]];}
function updateView(){
 if(!current)return;
 const r=ROOMS[current],yaw=viewer.yaw/DEG+r.worldOffset;
 $('heading').textContent=String(Math.round((yaw+360)%360)).padStart(3,'0')+'°';
 $('needle').style.transform='rotate('+(-yaw)+'deg)';
 for(const el of $('hotspots').children){
  const l=r.links[Number(el.dataset.index)],angles=hotspotAngles(r,l),p=viewer.project(...angles);
  el.hidden=!p;if(p){el.style.left=p.x+'px';el.style.top=p.y+'px';}
 }
 const next=nearestLink(r);$('forward').textContent=next&&viewer.project(next[1],next[2])?'Move forward':'Look toward doorway';
}
async function openRoom(key,from=null,keepView=false){
 if(!ROOMS[key])return;
 const r=ROOMS[key],id=++pending,mode=condition;requestedRoom=key;
 updateConditionUI();
 $('loading').classList.add('show');$('loading').textContent='Opening '+r.label.toLowerCase()+'…';
 try{
  // Enter facing away from the arrival doorway, like moving to the next Street View point.
  // The photographic compass is aligned to the reference model rather than independently rotated.
  const back=from&&r.pos&&ROOMS[from]?.pos?r.links.find(l=>l[0]===from):null;
  const yaw=back?((back[1]+360)%360)-180:r.yaw;
  const view=keepView&&current===key?{yaw:viewer.yaw/DEG,pitch:viewer.pitch/DEG,fov:viewer.fov/DEG}:{yaw,pitch:-4,fov:defaultFov(key)};
  const ok=await viewer.load(panoramaSrc(key,mode),view);
  if(!ok||id!==pending)return;
  current=key;$('roomName').textContent=r.label;
  $('roomSelect').value=key;for(const k of order){buttons[k].classList.toggle('active',k===key);buttons[k].setAttribute('aria-pressed',String(k===key))}
  $('hotspots').replaceChildren();
  r.links.forEach((l,i)=>{const b=document.createElement('button');b.className='hotspot';b.dataset.index=i;b.innerHTML='<i>›</i><span>'+ROOMS[l[0]].label+'</span>';b.setAttribute('aria-label','Move to '+ROOMS[l[0]].label);b.addEventListener('click',()=>openRoom(l[0],current));$('hotspots').appendChild(b);});
  $('photoLink').href=$('mobilePhotos').href='photos.html#view='+r.thumb+'&condition='+mode;
  $('doorList').replaceChildren();
  for(const l of r.links){const b=document.createElement('button');b.textContent=ROOMS[l[0]].label;b.addEventListener('click',()=>openRoom(l[0],key));$('doorList').append(b)}
  $('loading').classList.remove('show');updateView();
  history.replaceState(null,'','#room='+key+'&condition='+mode);paintPlanSelection();
  const alternate=new Image();alternate.src=panoramaSrc(key,mode==='before'?'after':'before');
 }catch(e){if(id===pending){$('loading').textContent='View unavailable. Try another room.';console.error(e);}}
}
function defaultFov(key){return canvas.clientWidth<canvas.clientHeight?96:key==='passage'?98:key==='living'?96:83}
function nearestLink(r){const heading=viewer.yaw/DEG,diff=x=>Math.abs(((x-heading+540)%360)-180);return [...r.links].sort((a,b)=>diff(a[1])-diff(b[1]))[0]}
function forward(){
 if(!current)return;const l=nearestLink(ROOMS[current]);if(!l)return;
 if(viewer.project(l[1],l[2]))openRoom(l[0],current);else viewer.reset(l[1],-12,defaultFov(current));
}
$('forward').addEventListener('click',forward);
const pointers=new Map();let lastPinch=0,dragged=false;
canvas.addEventListener('pointerdown',e=>{pointers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId);lastPinch=0;dragged=false});
canvas.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;
 const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pointers.size===2){const v=[...pointers.values()],dist=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(lastPinch) viewer.zoomBy(dist/lastPinch);lastPinch=dist;dragged=true;}
 else{viewer.turn(e.clientX-prev[0],e.clientY-prev[1]);dragged=true;}
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{pointers.delete(e.pointerId);lastPinch=0});
canvas.addEventListener('wheel',e=>{e.preventDefault();viewer.zoomBy(e.deltaY<0?1.11:1/1.11)},{passive:false});
$('zoomIn').onclick=()=>viewer.zoomBy(1.15);$('zoomOut').onclick=()=>viewer.zoomBy(1/1.15);
$('reset').onclick=()=>{if(current)viewer.reset(ROOMS[current].yaw,-4,defaultFov(current))};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('experience').requestFullscreen?.();}catch{}};
window.addEventListener('keydown',e=>{if($('planDialog').open||e.target.tagName==='SELECT')return;let dy=0,dp=0;if(e.key==='ArrowLeft'||e.key==='a')dy=-9*DEG;if(e.key==='ArrowRight'||e.key==='d')dy=9*DEG;if(e.key==='ArrowUp')dp=8*DEG;if(e.key==='ArrowDown')dp=-8*DEG;if(e.key==='w')forward();if(dy||dp){e.preventDefault();viewer.setView(viewer.yaw+dy,viewer.pitch+dp)}});
window.addEventListener('resize',()=>viewer.render());
const plan=$('floorMap'),ns='http://www.w3.org/2000/svg';
const svg=(tag,atts,parent=plan)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(atts))e.setAttribute(k,v);parent.append(e);return e};
function rect(x1,x2,z1,z2,attrs){x1=Math.max(-4.7,x1);z1=Math.max(-5.95,z1);x2=Math.min(5.16,x2);z2=Math.min(4.38,z2);if(x2<=x1||z2<=z1)return;return svg('rect',{x:x1*100,y:z1*100,width:(x2-x1)*100,height:(z2-z1)*100,...attrs})}
const planLabels={};
// The floor rectangles use the directly exported dimensions of the original source model.
const floors=[[-2.60,1.30,-2.20,2.35],[1.3,4.4,-1.1,1.95],[1.3,2.74,-2.16,-1.26],[-.45,1.12,-3.7,-2.2],[-3.6,-.46,-5.2,-2.3],[1.12,4.45,-5.4,-2.26],[-.32,.95,-5.75,-3.65],[2.86,4.85,-2.26,-1.12],[2.2,4.95,1.95,3.95],[-4.7,-2.6,-1.15,2.4]];
async function setupPlan(){
 for(const f of floors)rect(...f,{fill:'#e4decf',stroke:'#d0c5b5','stroke-width':1});
 const colliders=await fetch('rendered/plan.json').then(r=>r.json());
 for(const c of colliders)if(c.layer!=='ground')rect(c.minX,c.maxX,c.minZ,c.maxZ,{fill:c.door?'#c09a63':'#50534c',opacity:c.door?.62:.9});
 for(const k of order){
  const r=ROOMS[k];if(!r.pos)continue;const g=svg('g',{class:'plan-label',role:'button',tabindex:0,'aria-label':r.label});
  const x=r.pos[0]*100,z=r.pos[1]*100,label=r.label.replace(' bedroom',' BR').replace(' bathroom',' WC');
  const c=svg('circle',{cx:x,cy:z-10,r:12,fill:'#9a825a',stroke:'#fff8e8','stroke-width':3},g);
  const t=svg('text',{x,y:z+14,'text-anchor':'middle',fill:'#272b24','font-size':15,'font-weight':660,stroke:'#f6f0e4','stroke-width':4,'paint-order':'stroke'},g);t.textContent=label;
  const activate=()=>{$('planDialog').close();openRoom(k)};g.addEventListener('click',activate);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
  planLabels[k]=c;
 }
 paintPlanSelection();
}
function paintPlanSelection(){for(const k of Object.keys(planLabels)){planLabels[k].setAttribute('fill',k===current?'#c38939':'#8b927b');planLabels[k].setAttribute('r',k===current?16:12)}}
function showPlan(){$('planDialog').showModal()}
$('sideMap').onclick=showPlan;$('mapToggle').onclick=showPlan;$('closePlan').onclick=()=>$('planDialog').close();$('planFree').onclick=()=>$('planDialog').close();
setupPlan().catch(console.error);
$('beforeMode').onclick=()=>setCondition('before');$('afterMode').onclick=()=>setCondition('after');
openRoom(initialRoom);
