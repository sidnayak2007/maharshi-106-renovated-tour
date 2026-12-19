import {PanoramaViewer,DEG} from './panorama.js';
import {PANO,SCENE_PANO,PLAN} from './pano-config.js';
const scenes = [
  {id:'entry',title:'Stained-glass entrance',group:'Entrance',area:'Entrance',desc:'The restored original doorway and decorative stained glass.',links:[['arch',75,76,'Enter apartment'],['parking',18,76,'Parking']]},
  {id:'arch',title:'Living room',group:'Living',area:'Living area',desc:'Original arches, freshly painted walls and new ivory flooring.',links:[['dining',78,74,'Dining area'],['hall',19,70,'Rear passage'],['alcove',37,72,'Pooja alcove'],['entry',48,91,'Entrance']]},
  {id:'living',title:'Mustard accent wall',group:'Living',area:'Living area',desc:'The same golden-yellow wall, now freshly painted.',links:[['hall',71,74,'Rear passage'],['alcove',91,77,'Pooja alcove'],['arch',48,91,'Living room']]},
  {id:'dining',title:'Dining area',group:'Living',area:'Living area',desc:'Refreshed window, lighting and original wall colours.',links:[['kitchen-entry',91,75,'Kitchen'],['showcase',28,71,'Showcase'],['arch',52,92,'Living room']]},
  {id:'showcase',title:'Original showcase',group:'Living',area:'Living area',desc:'Refinished maroon cabinet with its original glass doors.',links:[['dining',18,81,'Dining area'],['arch',55,92,'Living room']]},
  {id:'kitchen-entry',title:'Kitchen doorway',group:'Kitchen',area:'Kitchen',desc:'The original kitchen layout, restored and ready to use.',links:[['kitchen',57,77,'Enter kitchen'],['dining',20,95,'Dining area']]},
  {id:'kitchen',title:'Kitchen worktop',group:'Kitchen',area:'Kitchen',desc:'Repaired yellow-and-blue cabinets and a refreshed worktop.',links:[['sink',79,77,'Sink'],['kitchen-overhead',42,21,'Upper cabinets'],['kitchen-entry',27,91,'Doorway']]},
  {id:'sink',title:'Sink and window',group:'Kitchen',area:'Kitchen',desc:'Clean granite, new sink fittings and renewed window glazing.',links:[['kitchen',20,83,'Worktop'],['kitchen-overhead',33,24,'Upper cabinets']]},
  {id:'kitchen-overhead',title:'Upper cabinets',group:'Kitchen',area:'Kitchen',desc:'The original cupboards repaired with updated hardware.',links:[['kitchen',56,79,'Worktop'],['sink',82,89,'Sink']]},
  {id:'hall',title:'Rear passage',group:'Hall',area:'Hallway',desc:'Original shaped archway, doors and refreshed finishes.',links:[['bedroom-one',77,71,'Master bedroom'],['bedroom-two',19,72,'West bedroom'],['bath-two',48,67,'Common bathroom'],['living',48,94,'Living area']]},
  {id:'bedroom-one',title:'Master bedroom — doorway',group:'Bedroom 1',area:'Bedrooms',desc:'Lavender and cream walls, new floor tiles and restored doors.',links:[['bedroom-one-window',26,74,'Window view'],['bath-one',60,78,'Attached bathroom'],['hall',91,87,'Hallway']]},
  {id:'bedroom-one-window',title:'Master bedroom — window',group:'Bedroom 1',area:'Bedrooms',desc:'Restored window opening and brighter, newly painted walls.',links:[['bedroom-one',18,79,'Doorway'],['hall',42,90,'Hallway']]},
  {id:'bedroom-two',title:'West bedroom — doorway',group:'Bedroom 2',area:'Bedrooms',desc:'Original pale lavender wall and maroon beam retained.',links:[['bedroom-two-window',74,74,'Window view'],['hall',15,87,'Hallway']]},
  {id:'bedroom-two-window',title:'West bedroom — window',group:'Bedroom 2',area:'Bedrooms',desc:'Refreshed cream walls and renewed window with original grille.',links:[['bedroom-two',20,82,'Doorway'],['hall',82,78,'Rear passage']]},
  {id:'bath-one',title:'Attached bathroom — toilet',group:'Bathroom 1',area:'Bathrooms',desc:'New tiles, sanitary fittings and a clean, practical finish.',links:[['basin',80,73,'Washbasin'],['bedroom-one',35,94,'Bedroom 1']]},
  {id:'basin',title:'Attached bathroom — basin',group:'Bathroom 1',area:'Bathrooms',desc:'New washbasin, simple chrome fittings and clean wall tiles.',links:[['bath-one',18,83,'Toilet'],['bedroom-one',82,91,'Bedroom 1']]},
  {id:'bath-two',title:'Common bathroom',group:'Bathroom 2',area:'Bathrooms',desc:'Retiled toilet, renewed fixtures and original window opening.',links:[['hall',49,91,'Rear passage']]},
  {id:'alcove',title:'Pooja alcove',group:'Pooja',area:'Living area',desc:'The original narrow tiled pooja alcove, cleaned and restored.',links:[['arch',49,88,'Living room']]},
  {id:'parking',title:'Ground-floor parking',group:'Entrance',area:'Entrance',desc:'A modest visual refresh of the shared staircase and parking.',links:[['entry',42,56,'Go upstairs']]}
];
const categories=['All','Entrance','Living area','Kitchen','Hallway','Bedrooms','Bathrooms'];
const $=id=>document.getElementById(id);
const viewport=$('viewport'),stage=$('stage'),photo=$('scenePhoto'),backdrop=$('backdrop');
const byId=new Map(scenes.map((s,i)=>[s.id,i]));
let index=0,renovated=true,area='All',zoom=1,panX=0,panY=0,baseW=1,baseH=1,loaded=false,loadId=0;
let viewMode='photo',panoViewer=null,panoFailure=false,panoMarkerNodes=[];
const PANORAMA='360';
const PANO_ORDER=['parking','entry','arch','dining','kitchen','alcove','hall','bedroom-one','bath-one','bedroom-two','bath-two'];
const isPano=()=>viewMode===PANORAMA;
const activePano=()=>PANO[SCENE_PANO[activeScene().id]];
let dragStart=null,pointers=new Map(),pinch=null,moved=false;
const asset=(id,kind='')=>'assets/'+id+kind+'.webp';
const getScene=id=>scenes[byId.get(id)];
function activeScene(){return scenes[index]}
function visibleScenes(){return isPano()?PANO_ORDER.map(getScene):scenes}
function isCurrent(s){return isPano()?SCENE_PANO[s.id]===SCENE_PANO[activeScene().id]:s.id===activeScene().id}
function displayTitle(s){return isPano()?PANO[SCENE_PANO[s.id]].title:s.title}
function tourIndex(){return visibleScenes().findIndex(isCurrent)}
function applyTransform(){
  const halfX=Math.max(0,(baseW*zoom-viewport.clientWidth)/2);
  const halfY=Math.max(0,(baseH*zoom-viewport.clientHeight)/2);
  panX=Math.max(-halfX,Math.min(halfX,panX));
  panY=Math.max(-halfY,Math.min(halfY,panY));
  stage.style.transform='translate(calc(-50% + '+panX+'px),calc(-50% + '+panY+'px)) scale('+zoom+')';
  stage.style.setProperty('--inverse',String(1/zoom));
  $('zoomOut').disabled=zoom<=1.001;
  $('zoomIn').disabled=zoom>=3.999;
}
function resize(reset=false){
  if(isPano()){panoViewer?.render();return;}
  if(!photo.naturalWidth||!viewport.clientWidth||!viewport.clientHeight)return;
  const ratio=Math.min(viewport.clientWidth/photo.naturalWidth,viewport.clientHeight/photo.naturalHeight);
  baseW=photo.naturalWidth*ratio;baseH=photo.naturalHeight*ratio;
  stage.style.width=baseW+'px';stage.style.height=baseH+'px';
  if(reset){zoom=1;panX=0;panY=0}
  applyTransform();
}
function zoomAt(next,clientX=viewport.getBoundingClientRect().left+viewport.clientWidth/2,clientY=viewport.getBoundingClientRect().top+viewport.clientHeight/2){
  next=Math.min(4,Math.max(1,next));if(next===zoom)return;
  const rect=viewport.getBoundingClientRect();
  const x=clientX-rect.left-rect.width/2,y=clientY-rect.top-rect.height/2;
  const scale=next/zoom;
  panX=x-(x-panX)*scale;panY=y-(y-panY)*scale;zoom=next;
  applyTransform();
}
function getHref(id){return '#view='+encodeURIComponent(id)+(isPano()?'&mode=360':'')+'&condition='+(renovated?'after':'before')}
function renderHotspots(){
  const h=$('hotspots');h.replaceChildren();
  for(const [destination,x,y,label] of activeScene().links){
    const b=document.createElement('button');b.className='hotspot'+(y>=80?' edge-bottom':'');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','Move to '+label);b.title='Move to '+label;
    const circle=document.createElement('span');circle.className='floor-marker';circle.setAttribute('aria-hidden','true');
    const text=document.createElement('span');text.className='hot-label';text.textContent=label;
    b.append(circle,text);b.addEventListener('click',e=>{e.stopPropagation();go(destination)});h.append(b);
  }
}
function renderRoute(){
  const grid=$('routeGrid');grid.replaceChildren();
  const minX=-4.78,maxX=5.08,minZ=-5.90,maxZ=4.10;
  const selected=SCENE_PANO[activeScene().id];
  for(const node of PLAN){
    const [x1,z1,x2,z2]=node.rect;
    const b=document.createElement('button');b.className='route-node plan-room';
    b.textContent=node.short;b.title=node.name;b.setAttribute('aria-label','Explore '+node.name);
    b.style.left=((x1-minX)/(maxX-minX)*100)+'%';b.style.top=((z1-minZ)/(maxZ-minZ)*100)+'%';
    b.style.width=((x2-x1)/(maxX-minX)*100)+'%';b.style.height=((z2-z1)/(maxZ-minZ)*100)+'%';
    if(SCENE_PANO[node.id]===selected)b.classList.add('active');
    b.addEventListener('click',()=>{go(node.id);closeMap()});grid.append(b);
  }
  const parking=document.createElement('button');parking.className='plan-parking'+(selected==='parking'?' active':'');
  parking.textContent='Ground floor parking';parking.setAttribute('aria-label','Explore ground-floor parking');
  parking.addEventListener('click',()=>{go('parking');closeMap()});grid.append(parking);
}
function updatePanoramaMarkers(viewer){
  if(!isPano()||!viewer.ready)return;
  const heading=((Math.round(viewer.yaw/DEG)%360)+360)%360;
  $('headingText').textContent=String(heading).padStart(3,'0')+'°';
  $('compassNeedle').style.transform='rotate('+heading+'deg)';
  $('zoomOut').disabled=viewer.fov>=104.9*DEG;$('zoomIn').disabled=viewer.fov<=28.1*DEG;
  for(const {button,yaw,pitch} of panoMarkerNodes){
    const xy=viewer.project(yaw,pitch);button.hidden=!xy;
    if(xy){const half=Math.min(button.offsetWidth/2,viewport.clientWidth/2-6);button.style.left=Math.max(half+6,Math.min(viewport.clientWidth-half-6,xy.x))+'px';button.style.top=xy.y+'px'}
  }
}
function renderPanoHotspots(){
  const h=$('panoHotspots');h.replaceChildren();panoMarkerNodes=[];
  for(const [destination,yaw,pitch,label] of activePano().links){
    const b=document.createElement('button');b.className='hotspot';b.hidden=true;b.setAttribute('aria-label','Move to '+label);b.title='Move to '+label;
    const circle=document.createElement('span');circle.className='floor-marker';circle.setAttribute('aria-hidden','true');
    const caption=document.createElement('span');caption.className='hot-label';caption.textContent=label;
    b.append(circle,caption);b.addEventListener('click',e=>{e.stopPropagation();go(destination)});h.append(b);
    panoMarkerNodes.push({button:b,yaw,pitch});
  }
}
function openPanorama(){
  if(panoViewer)return panoViewer;
  panoViewer=new PanoramaViewer($('panoramaCanvas'),updatePanoramaMarkers);return panoViewer;
}
function updateViewMode(){
  viewport.classList.toggle('pano-active',isPano());
  $('panoToggle').setAttribute('aria-pressed',String(isPano()));
  $('panoToggleLabel').textContent=isPano()?'Return to photos':'Illustrative 360°';
  $('panoToggle').title=isPano()?'Return to fixed photographic viewpoints':'Explore the room in a spherical 360 degree reconstruction';
  $('hintDesktop').textContent=isPano()?'Drag to turn anywhere · Scroll to zoom · Select a marker':'Zoom to pan · Scroll to zoom · Select a marker to move';
  $('hintTouch').textContent=isPano()?'Swipe to turn · Pinch to zoom · Tap a marker':'Zoom to pan · Pinch to zoom · Tap a marker';
  if(panoFailure){$('panoToggle').disabled=true;$('panoToggleLabel').textContent='360° unavailable'}
}
function displayPanorama(id,view=null){
  const cfg=activePano();const src=(renovated?(cfg.src||'assets/panorama-'+cfg.file+'.webp'):'before-photo/'+cfg.file+'.webp')+(['entry','pooja','common'].includes(cfg.file)?'?v=8':'');renderPanoHotspots();
  let viewer;
  try{viewer=openPanorama()}catch(e){fallbackToPhotos('360° viewing is unavailable on this browser.');return;}
  viewer.load(src,view||{yaw:cfg.yaw||0,pitch:0,fov:viewport.clientWidth<viewport.clientHeight?86:80}).then(ok=>{
    if(!ok||id!==loadId||!isPano())return;
    loaded=true;$('loading').classList.remove('visible');updatePanoramaMarkers(viewer);
  }).catch(()=>{if(id===loadId&&isPano())fallbackToPhotos('This panorama could not be loaded. Showing the photo view instead.')});
}
function fallbackToPhotos(message){
  panoFailure=true;viewMode='photo';displayScene();$('sceneSubtitle').textContent=message;
}
function setViewMode(mode){
  if(mode===viewMode)return;
  if(mode===PANORAMA){
    if(panoFailure)return;
  }
  viewMode=mode;displayScene();
}
function renderTabs(){
  $('areaTabs').replaceChildren();
  for(const cat of categories){
    const b=document.createElement('button');b.textContent=cat;b.className=area===cat?'active':'';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(area===cat));b.addEventListener('click',()=>{area=cat;renderTabs();renderList()});$('areaTabs').append(b);
  }
}
function renderList(){
  $('viewList').replaceChildren();
  visibleScenes().filter(s=>area==='All'||s.area===area).forEach(s=>{
    const b=document.createElement('button');b.className='view-item'+(isCurrent(s)?' active':'');b.setAttribute('aria-current',String(isCurrent(s)));
    const img=document.createElement('img');img.src=asset(s.id,renovated?'-thumb':'-before');img.alt='';img.loading='lazy';
    const box=document.createElement('span'),strong=document.createElement('strong'),small=document.createElement('small');
    strong.textContent=displayTitle(s);small.textContent=s.area;box.append(strong,small);const dot=document.createElement('i');dot.setAttribute('aria-hidden','true');b.append(img,box,dot);
    b.addEventListener('click',()=>{go(s.id);closeMap()});$('viewList').append(b);
  });
}
function renderFilm(scroll=true){
  const items=$('filmItems');items.replaceChildren();
  visibleScenes().forEach(s=>{
    const b=document.createElement('button');b.className='thumb'+(isCurrent(s)?' active':'');b.setAttribute('aria-label','View '+displayTitle(s));b.setAttribute('aria-current',String(isCurrent(s)));
    const img=document.createElement('img');img.src=asset(s.id,renovated?'-thumb':'-before');img.loading='lazy';img.alt='';
    const span=document.createElement('span');span.textContent=displayTitle(s);b.append(img,span);b.addEventListener('click',()=>go(s.id));items.append(b);
  });
  if(scroll){const active=items.querySelector('.active');if(active){items.scrollLeft=Math.max(0,active.offsetLeft-items.offsetLeft-items.clientWidth/2+active.clientWidth/2)}}
}
function setButtons(){
  $('afterBtn').classList.toggle('selected',renovated);$('beforeBtn').classList.toggle('selected',!renovated);
  $('afterBtn').setAttribute('aria-pressed',String(renovated));$('beforeBtn').setAttribute('aria-pressed',String(!renovated));
}
function preload(s){for(const [id] of s.links){const i=new Image();i.src=asset(id,renovated?'':'-before')}}
function displayScene(view=null){
  const s=activeScene(),id=++loadId;loaded=false;
  $('loading').textContent=isPano()?'Opening 360° room…':'Opening viewpoint…';
  $('loading').classList.add('visible');
  updateViewMode();
  if(isPano()){
    const cfg=activePano();
    $('currentTitle').textContent=cfg.title;$('currentArea').textContent=s.area.toUpperCase();
    $('sceneTitle').textContent=cfg.title;$('sceneSubtitle').textContent='Drag in any direction to explore this reconstructed room.';
    $('viewStatus').textContent=renovated?'REFERENCE-GUIDED RENOVATION':'BEFORE RENOVATION · RECONSTRUCTION';
    displayPanorama(id,view);
  }else{
    const src=asset(s.id,renovated?'':'-before');
    const incoming=new Image();
    incoming.onload=()=>{
      if(id!==loadId)return;
      photo.src=src;photo.alt=(renovated?'Renovation concept: ':'Original photograph: ')+s.title;
      backdrop.style.backgroundImage='url("'+src+'")';
      photo.style.display='block';stage.style.opacity='1';
      const waitLoaded=()=>{if(id!==loadId)return;resize(true);loaded=true;$('loading').classList.remove('visible')};
      if(photo.complete&&photo.naturalWidth)waitLoaded();else photo.onload=waitLoaded;
      preload(s);
    };
    incoming.onerror=()=>{if(id===loadId){$('loading').textContent='Unable to load photograph';}};
    incoming.src=src;
    $('currentTitle').textContent=s.title;$('currentArea').textContent=s.area.toUpperCase();
    $('sceneTitle').textContent=s.title;$('sceneSubtitle').textContent=renovated?s.desc:'Original reference photograph before the proposed renovation.';
    $('viewStatus').textContent=renovated?'RENOVATION CONCEPT':'ORIGINAL PHOTO';
    renderHotspots();
  }
  const n=visibleScenes().length,i=tourIndex();
  $('prevScene').disabled=i===0;$('nextScene').disabled=i===n-1;
  $('prevScene').textContent='Previous';$('nextScene').textContent=isPano()?'Next room':'Next view';
  $('filmTitle').textContent=isPano()?'360° room views':'All viewpoints';$('filmCount').textContent=n+' views';
  $('progressText').textContent=(i+1)+' of '+n+(isPano()?' spherical views':' viewpoints');$('progressBar').style.width=((i+1)/n*100)+'%';
  renderRoute();renderList();renderFilm();setButtons();
  $('tourLink').href='./#room='+activePano().file+'&condition='+(renovated?'after':'before');
  history.replaceState(null,'',getHref(s.id));
}
function go(id){
  if(!byId.has(id))return;index=byId.get(id);
  if(area!=='All'&&area!==activeScene().area){area=activeScene().area;renderTabs();}
  displayScene();
}
function step(delta){const list=visibleScenes(),i=tourIndex(),next=Math.min(list.length-1,Math.max(0,i+delta));if(next!==i)go(list[next].id)}
function setMode(after){if(renovated!==after){const view=isPano()&&panoViewer?{yaw:panoViewer.yaw/DEG,pitch:panoViewer.pitch/DEG,fov:panoViewer.fov/DEG}:null;renovated=after;displayScene(view)}}
function showMap(){ $('sidebar').classList.add('open');$('showMap').setAttribute('aria-expanded','true') }
function closeMap(){ $('sidebar').classList.remove('open');$('showMap').setAttribute('aria-expanded','false') }
$('showMap').addEventListener('click',()=>{$('sidebar').classList.contains('open')?closeMap():showMap()});
$('closeMap').addEventListener('click',closeMap);
$('afterBtn').addEventListener('click',()=>setMode(true));$('beforeBtn').addEventListener('click',()=>setMode(false));
$('prevScene').addEventListener('click',()=>step(-1));$('nextScene').addEventListener('click',()=>step(1));
$('panoToggle').addEventListener('click',()=>setViewMode(isPano()?'photo':PANORAMA));
$('zoomIn').addEventListener('click',()=>isPano()?panoViewer?.zoomBy(1.2):zoomAt(zoom*1.25));
$('zoomOut').addEventListener('click',()=>isPano()?panoViewer?.zoomBy(1/1.2):zoomAt(zoom/1.25));
function resetCamera(){if(isPano()){panoViewer?.reset(activePano().yaw||0,0,viewport.clientWidth<viewport.clientHeight?86:80)}else{zoom=1;panX=0;panY=0;applyTransform()}}
$('resetView').addEventListener('click',resetCamera);$('compass').addEventListener('click',resetCamera);
function setStripCollapsed(collapsed){
 document.querySelector('.filmstrip').classList.toggle('collapsed',collapsed);$('stripToggle').textContent=collapsed?'Show previews':'Hide previews';
 $('stripToggle').setAttribute('aria-expanded',String(!collapsed));requestAnimationFrame(()=>resize());
}
$('stripToggle').addEventListener('click',()=>setStripCollapsed(!document.querySelector('.filmstrip').classList.contains('collapsed')));
// Preserve the image area on short screens; previews can always be expanded on demand.
if(matchMedia('(max-width:430px) and (max-height:650px), (orientation:landscape) and (max-height:550px)').matches)setStripCollapsed(true);
const tour=$('tour'),fullButton=$('fullscreen');
function syncFull(){const active=!!document.fullscreenElement||tour.classList.contains('immersive');fullButton.setAttribute('aria-pressed',String(active));fullButton.setAttribute('aria-label',active?'Exit fullscreen':'Toggle fullscreen');fullButton.title=active?'Exit fullscreen':'Fullscreen';}
fullButton.addEventListener('click',async()=>{
 if(tour.classList.contains('immersive')){tour.classList.remove('immersive');syncFull();resize();return}
 if(document.fullscreenElement){try{await document.exitFullscreen()}catch{}syncFull();return}
 try{if(tour.requestFullscreen){await tour.requestFullscreen();syncFull();return}}catch{}
 tour.classList.add('immersive');syncFull();resize();
});
document.addEventListener('fullscreenchange',syncFull);syncFull();
$('routeHelp').addEventListener('click',()=>$('aboutDialog').showModal());$('closeAbout').addEventListener('click',()=>$('aboutDialog').close());$('doneAbout').addEventListener('click',()=>$('aboutDialog').close());
const inputExcluded=e=>!!e.target.closest('button,.viewport-foot,.controls');
viewport.addEventListener('wheel',e=>{if(!loaded||inputExcluded(e))return;e.preventDefault();if(isPano())panoViewer?.zoomBy(Math.exp(-e.deltaY*.001));else zoomAt(zoom*Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
viewport.addEventListener('pointerdown',e=>{
  if(inputExcluded(e)||!loaded||(e.pointerType==='mouse'&&e.button!==0))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  viewport.setPointerCapture(e.pointerId);viewport.classList.add('dragging');
  if(pointers.size===1){dragStart={x:e.clientX,y:e.clientY,panX,panY};moved=false;pinch=null}
  if(pointers.size===2){
    const [a,b]=[...pointers.values()];pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),zoom,fov:panoViewer?.fov};dragStart=null;
  }
});
viewport.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size>=2&&pinch){
    const [a,b]=[...pointers.values()];const distance=Math.hypot(a.x-b.x,a.y-b.y);
    if(pinch.distance>0){if(isPano())panoViewer?.setFov(pinch.fov*pinch.distance/distance);else zoomAt(pinch.zoom*distance/pinch.distance,(a.x+b.x)/2,(a.y+b.y)/2);}
  }else if(dragStart){
    const dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y;moved ||= Math.hypot(dx,dy)>4;
    if(isPano()){panoViewer?.turn(dx,dy);dragStart.x=e.clientX;dragStart.y=e.clientY;}else{panX=dragStart.panX+dx;panY=dragStart.panY+dy;applyTransform();}
  }
});
function endPointer(e){pointers.delete(e.pointerId);if(pointers.size===1){const [p]=pointers.values();dragStart={x:p.x,y:p.y,panX,panY};pinch=null}else if(pointers.size===0){viewport.classList.remove('dragging');dragStart=null;pinch=null}}
viewport.addEventListener('pointerup',endPointer);viewport.addEventListener('pointercancel',endPointer);viewport.addEventListener('lostpointercapture',endPointer);
window.addEventListener('blur',()=>{pointers.clear();dragStart=null;pinch=null;viewport.classList.remove('dragging')});
viewport.addEventListener('dblclick',e=>{if(!inputExcluded(e)){if(isPano())panoViewer?.setFov(panoViewer.fov<60*DEG?80*DEG:42*DEG);else zoomAt(zoom===1?1.8:1,e.clientX,e.clientY)}});
window.addEventListener('keydown',e=>{
  if(e.target.closest('input,dialog')||$('aboutDialog').open||e.ctrlKey||e.altKey||e.metaKey)return;
  const k=e.key.toLowerCase();
  if(k==='escape'&&tour.classList.contains('immersive')){tour.classList.remove('immersive');syncFull();resize();return}
  if(isPano()&&panoViewer?.ready){
    if(k==='arrowleft'||k==='a'){e.preventDefault();panoViewer.setView(panoViewer.yaw-.16,panoViewer.pitch)}
    else if(k==='arrowright'||k==='d'){e.preventDefault();panoViewer.setView(panoViewer.yaw+.16,panoViewer.pitch)}
    else if(k==='arrowup'){e.preventDefault();panoViewer.setView(panoViewer.yaw,panoViewer.pitch+.14)}
    else if(k==='arrowdown'){e.preventDefault();panoViewer.setView(panoViewer.yaw,panoViewer.pitch-.14)}
    else if(k==='w'){e.preventDefault();const link=activePano().links[0];if(link)go(link[0])}
    else if(k==='s'){e.preventDefault();step(-1)}
    else if(k==='+'||k==='=')panoViewer.zoomBy(1.2);
    else if(k==='-')panoViewer.zoomBy(1/1.2);
    else if(k==='escape')closeMap();
    return;
  }
  if(e.target.closest('button'))return;
  if(k==='arrowup'||k==='w'){e.preventDefault();const first=activeScene().links[0];if(first)go(first[0])}
  else if(k==='arrowright'||k==='d'){e.preventDefault();step(1)}
  else if(k==='arrowleft'||k==='a'||k==='arrowdown'||k==='s'){e.preventDefault();step(-1)}
  else if(k==='+'||k==='=')zoomAt(zoom*1.25);
  else if(k==='-')zoomAt(zoom/1.25);
  else if(k==='escape')closeMap();
});
const observer=new ResizeObserver(()=>resize());observer.observe(viewport);
function readHash(){const params=new URLSearchParams(location.hash.slice(1));return {id:params.get('view'),mode:params.get('mode'),condition:params.get('condition')}}
window.addEventListener('hashchange',()=>{const h=readHash();if(h.id&&byId.has(h.id)){viewMode=h.mode==='360'?PANORAMA:'photo';renovated=h.condition!=='before';go(h.id)}});
renderTabs();
const initial=readHash();if(initial.mode==='360')viewMode=PANORAMA;renovated=initial.condition!=='before';
go(initial.id&&byId.has(initial.id)?initial.id:'entry');
