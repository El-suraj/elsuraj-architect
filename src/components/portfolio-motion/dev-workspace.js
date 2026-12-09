import * as T from 'three';

export function mountDevWorkspace(figure) {
  const stage = figure.querySelector('.workspace-stage');
  const flat = stage.querySelector('.workspace-model');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const view = document.createElement('div');
  view.className = 'orbit-stage';
  view.tabIndex = 0;
  view.setAttribute('role', 'group');
  view.setAttribute('aria-label', 'Interactive 3D developer workspace');
  view.setAttribute('aria-describedby', 'orbit-help');
  let renderer;
  try {
    const canvas = document.createElement('canvas');
    const attrs = {alpha:true, antialias:true, powerPreference:'low-power'};
    const context = canvas.getContext('webgl2', attrs) || canvas.getContext('webgl', attrs);
    if (!context) return;
    renderer = new T.WebGLRenderer({...attrs, canvas, context});
  } catch { return; }
  stage.append(view);
  view.append(renderer.domElement);
  const controls = document.createElement('div');
  controls.className = 'orbit-controls';
  controls.setAttribute('aria-label','3D workspace controls');
  controls.setAttribute('role','group');
  controls.innerHTML = '<button type="button" data-orbit="mode" aria-pressed="false">Move mode</button><button type="button" data-orbit="in" aria-label="Zoom in">+</button><button type="button" data-orbit="out" aria-label="Zoom out">−</button><button type="button" data-orbit="spin" aria-pressed="false">Auto-rotate</button><button type="button" data-orbit="reset" class="orbit-reset">Reset view</button>';
  const help = document.createElement('p');
  help.id = 'orbit-help';
  help.className = 'orbit-help';
  help.textContent = 'Drag to rotate • Shift + drag or Move to pan • Pinch to zoom';
  figure.querySelector('.workstation-foot').before(controls, help);
  figure.removeAttribute('aria-hidden');
  figure.setAttribute('aria-label','Developer workspace');
  flat.hidden = true;
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.32;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, .1, 120);
  const rig = new T.Group();
  scene.add(rig);
  scene.add(new T.HemisphereLight(0xd7cbff, 0x675674, 2.05));
  function light(color, intensity, x, y, z) {
    const l = new T.DirectionalLight(color, intensity);
    l.position.set(x,y,z); scene.add(l);
  }
  light(0xe3d6ff, 3, 5, 8, 5); light(0x8b65ff, 2.5, -4, 3, -4); light(0x80ffd0, .65, -5, 1, 4);
  const mat = (color, metalness=.18, roughness=.58, extra={}) => new T.MeshStandardMaterial({color, metalness, roughness, ...extra});
  const violet = mat(0x55406e), dark = mat(0x181527), bevel = mat(0x9a72cc,.4,.35), slate = mat(0x2f2644),
    graphite = mat(0x3a334e), keycap = mat(0x685980), tint = mat(0x8d7fa6), rubber = mat(0x171721),
    green = mat(0x70e5ad,.04,.35,{emissive:0x47bc8d,emissiveIntensity:.36}),
    ceramic = mat(0x976ecc,.08,.29), leaf = mat(0x329572,0,.78), leafLight = mat(0x6cb28f,0,.64);
  const box = (parent, w,h,d, x,y,z, material) => mesh(parent,new T.BoxGeometry(w,h,d),material,x,y,z);
  function mesh(parent,geo,material,x,y,z) {
    const m=new T.Mesh(geo,material); m.position.set(x,y,z); parent.add(m); return m;
  }
  function rounded(parent,w,h,depth,r,x,y,z,material) {
    const s = new T.Shape(), a=w/2,b=h/2;
    s.moveTo(-a+r,-b); s.lineTo(a-r,-b); s.quadraticCurveTo(a,-b,a,-b+r);
    s.lineTo(a,b-r); s.quadraticCurveTo(a,b,a-r,b); s.lineTo(-a+r,b);
    s.quadraticCurveTo(-a,b,-a,b-r); s.lineTo(-a,-b+r); s.quadraticCurveTo(-a,-b,-a+r,-b);
    const g = new T.ExtrudeGeometry(s,{depth:Math.max(.001,depth-.028),steps:1,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:2,curveSegments:6});
    g.translate(0,0,-(depth-.028)/2);
    return mesh(parent,g,material,x,y,z);
  }
  const slab = (parent,w,d,h,r,x,y,z,m) => {
    const plate=rounded(parent,w,d,h,r,x,y,z,m);
    plate.rotation.x=-Math.PI/2; return plate;
  };
  // Desk slab and beveled underglow.
  slab(rig,7.15,4.34,.34,.20,0,-.08,0,slate);
  slab(rig,7.08,4.28,.042,.18,0,-.13,0,bevel);
  slab(rig,7.02,4.22,.08,.17,0,.113,0,graphite);
  const backPanel = slab(rig,5.8,2.6,.016,.17,0,.159,.01,rubber);
  backPanel.rotation.z = .02;
  const feet = mat(0x211932);
  for (const x of [-2.92,2.92]) for (const z of [-1.68,1.68]) slab(rig,.43,.34,.12,.08,x,-.29,z,feet);

  // Portrait display with a locally drawn terminal texture.
  function makeScreen(w,h,layout) {
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const g=c.getContext('2d'); const tex=new T.CanvasTexture(c); tex.colorSpace=T.SRGBColorSpace;
    const palette=['#bba4ff','#6ce8b9','#f7a2cd','#85c6fe','#7c729a'];
    const paint = (blink=true) => {
      const grad=g.createLinearGradient(0,0,w,h); grad.addColorStop(0,'#211932');grad.addColorStop(1,'#0e1122');
      g.fillStyle=grad;g.fillRect(0,0,w,h);
      g.fillStyle='#322547';g.fillRect(0,0,w,48);
      for (let i=0;i<3;i++){g.beginPath();g.fillStyle=['#f987a9','#efc380','#88edaa'][i];g.arc(18+i*18,24,4,0,Math.PI*2);g.fill();}
      g.textBaseline='middle';g.font='20px monospace';g.fillStyle='#e2d5ff';g.fillText(layout==='main'?'workspace.ts':'build.log',83,25);
      const code=layout==='main' ? [
        ['01   ', 'import', ' { ship } from "./engine";'],
        ['02   ', 'const', ' workspace = {'],
        ['03     ', 'status:', ' "online",'],
        ['04     ', 'mode:', ' "build"'],
        ['05   ', '};'],
        ['06   ', 'await', ' ship(workspace);'],
        ['07   ', '✔  ', 'ready for the next idea']
      ] : [
        ['>   ', 'npm run build'],
        ['✔   ', 'Compiled'],
        ['✔   ', 'Checks passed'],
        ['>   ', 'Ready']
      ];
      const line=layout==='main'?37:41;
      for (let i=0;i<code.length;i++) {
        let x=20; const y=83+i*line; const parts=code[i];
        g.font=(layout==='main'?'23':'24')+'px monospace';
        for(let j=0;j<parts.length;j++){g.fillStyle=j===0?palette[4]:palette[(i+j)%4];g.fillText(parts[j],x,y);x+=g.measureText(parts[j]).width;}
      }
      if(blink){g.fillStyle='#9bfac4';g.fillRect(21,82+code.length*line,8,18);}
      tex.needsUpdate=true;
    }; paint();
    return {tex,paint};
  }
  const display = makeScreen(640,404,'main'), laptopDisplay=makeScreen(448,270,'log');
  const screenMaterial=(screen)=>new T.MeshBasicMaterial({map:screen.tex,toneMapped:false});
  const monitor=new T.Group(); monitor.position.set(-.93,.159,-.96); monitor.rotation.y=.09; rig.add(monitor);
  slab(monitor,1.43,.74,.065,.14,0,.037,0,bevel);
  box(monitor,.19,.76,.21,0,.42,-.03,violet);
  rounded(monitor,3.40,2.23,.15,.115,0,1.91,-.09,bevel);
  rounded(monitor,3.34,2.17,.08,.1,0,1.91,.002,dark);
  mesh(monitor,new T.PlaneGeometry(3.13,1.96),screenMaterial(display),0,1.928,.047);
  box(monitor,.105,.026,.013,1.40,.922,.054,green);
  for(let i=0;i<6;i++) box(monitor,.31,.017,.018,-.48+i*.192,2.75,-.171,dark);
  rounded(monitor,.46,.31,.045,.035,0,1.43,-.19,slate);
  box(monitor,.28,.018,.018,0,1.43,-.219,bevel);
  const laptop=new T.Group(); laptop.position.set(1.67,.16,.23); laptop.rotation.y=-.29; rig.add(laptop);
  slab(laptop,2.35,1.53,.085,.1,0,.055,0,bevel);
  slab(laptop,2.29,1.49,.041,.085,0,.113,0,violet);
  slab(laptop,.67,.32,.018,.032,0,.14,.46,tint);
  const lid=new T.Group(); lid.position.set(0,.13,-.69); lid.rotation.x=-.24; laptop.add(lid);
  rounded(lid,2.34,1.4,.058,.09,0,.70,0,bevel);
  rounded(lid,2.29,1.36,.043,.082,0,.70,.03,dark);
  mesh(lid,new T.PlaneGeometry(2.15,1.2),screenMaterial(laptopDisplay),0,.717,.056);
  slab(lid,.32,.03,.012,.005,0,.75,-.04,green).rotation.x=0;

  // Keycaps arranged in real depth, including the space bar.
  function keys(parent,rows,cols,dx,dz,x,y,z,scale) {
    const sample=new T.Object3D(), g=new T.BoxGeometry(scale,.031,scale*.82);
    const keys=new T.InstancedMesh(g,keycap,rows*cols);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      sample.position.set(x+dx*c,y,z+dz*r);
      sample.updateMatrix(); keys.setMatrixAt(r*cols+c,sample.matrix);
      if((c===0&&r===2)||(c===cols-1&&r===rows-1)) keys.setColorAt(r*cols+c,new T.Color(0xc8b6ff));
      else keys.setColorAt(r*cols+c,new T.Color(0xffffff));
    }
    parent.add(keys);
  }
  keys(laptop,4,12,.165,.151,-.905,.15,-.48,.132);
  const keyboard=new T.Group();keyboard.position.set(-.88,.17,.88);keyboard.rotation.y=-.04;rig.add(keyboard);
  slab(keyboard,2.63,1.02,.086,.1,0,.075,0,violet);
  slab(keyboard,2.54,.94,.029,.09,0,.128,0,dark);
  keys(keyboard,4,13,.178,.171,-1.068,.161,-.325,.15);
  box(keyboard,1.10,.031,.126,-.04,.16,.348,tint);
  const mouse=mesh(rig,new T.SphereGeometry(.22,22,12),bevel,.82,.233,1.49);
  mouse.scale.set(.94,.43,1.34);
  box(rig,.026,.012,.15,.82,.325,1.55,green);

  // Coffee, plant and stable light cues are modeled all the way around.
  const cup=new T.Group();cup.position.set(2.76,.16,1.43);rig.add(cup);
  mesh(cup,new T.CylinderGeometry(.31,.31,.036,32),slate,0,.018,0);
  const cupProfile=[new T.Vector2(.182,.043),new T.Vector2(.198,.055),new T.Vector2(.218,.36),new T.Vector2(.217,.374),new T.Vector2(.185,.374),new T.Vector2(.182,.356),new T.Vector2(.163,.082)];
  mesh(cup,new T.LatheGeometry(cupProfile,36),ceramic,0,0,0);
  mesh(cup,new T.CylinderGeometry(.181,.181,.012,28),mat(0x452934,0,.9),0,.30,0);
  mesh(cup,new T.TorusGeometry(.13,.035,10,24),ceramic,.247,.212,0);
  const plant=new T.Group();plant.position.set(-2.79,.16,-1.25);rig.add(plant);
  mesh(plant,new T.CylinderGeometry(.30,.235,.38,14),ceramic,0,.19,0);
  mesh(plant,new T.CylinderGeometry(.278,.278,.016,14),mat(0x463544,0,.91),0,.386,0);
  for(let i=0;i<8;i++){
    const a=i*2.399, len=i%3===0?.59:.45;
    const blade=mesh(plant,new T.SphereGeometry(1,12,9),i%2?leaf:leafLight,Math.cos(a)*.20,.45+len*.45,Math.sin(a)*.20);
    blade.scale.set(.096,len*.54,.035);
    blade.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.cos(a)*.73,.67,Math.sin(a)*.73).normalize());
  }
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=128;shadowCanvas.height=128;
  const sc=shadowCanvas.getContext('2d'), gradient=sc.createRadialGradient(64,64,11,64,64,64);
  gradient.addColorStop(0,'rgba(6,3,13,.68)');gradient.addColorStop(.65,'rgba(6,3,13,.42)');gradient.addColorStop(1,'rgba(6,3,13,0)');
  sc.fillStyle=gradient;sc.fillRect(0,0,128,128);
  const shadow=mesh(scene,new T.PlaneGeometry(11,8),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false}),0,-.39,0);
  shadow.rotation.x=-Math.PI/2;

  const defaults={yaw:.53,elev:.42,distance:13.0}, state={...defaults,px:0,py:0};
  const target=new T.Vector3(), pointers=new Map(), clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  const modeButton=controls.querySelector('[data-orbit=mode]'), spinButton=controls.querySelector('[data-orbit=spin]');
  let mode=false, spin=false, visible=false, manual=false, dragging=false, raf=0, then=0, lastBlink=null;
  function setSpin(next){spin=next;spinButton.setAttribute('aria-pressed',String(next));}
  function setMode(next){mode=next;modeButton.setAttribute('aria-pressed',String(next));view.classList.toggle('orbit-move',next);}
  function reset(){Object.assign(state,defaults,{px:0,py:0});manual=false;setSpin(false);setMode(false);}
  function zoom(factor){state.distance=clamp(state.distance*factor,7,23);}
  function pan(dx,dy){const s=state.distance*.0019; state.px=clamp(state.px-dx*s,-3.4,3.4);state.py=clamp(state.py+dy*s,-2.3,2.3);}
  function turn(dx,dy){state.yaw-=dx*.013;state.elev=clamp(state.elev+dy*.011,.10,1.31);}
  function updateCam(time) {
    const paused=figure.closest('.motion-paused') || reduced.matches;
    const idle=!paused && !manual && !dragging && !spin;
    const yaw=state.yaw+(idle ? Math.sin(time/1200)*.16 : 0);
    const elev=state.elev+(idle ? Math.sin(time/1600)*.042 : 0);
    const right=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
    const up=new T.Vector3(-Math.sin(elev)*Math.sin(yaw),Math.cos(elev),-Math.sin(elev)*Math.cos(yaw));
    target.set(0,.95,0).addScaledVector(right,state.px).addScaledVector(up,state.py);
    camera.position.copy(target).add(new T.Vector3(Math.sin(yaw)*Math.cos(elev),Math.sin(elev),Math.cos(yaw)*Math.cos(elev)).multiplyScalar(state.distance));
    camera.lookAt(target);
  }
  function draw(time=performance.now()){
    const paused=figure.closest('.motion-paused') || reduced.matches;
    const blink=paused || (time%1240)<660;
    if(blink!==lastBlink){display.paint(blink);laptopDisplay.paint(blink);lastBlink=blink;}
    updateCam(time);
    renderer.render(scene,camera);
  }
  function clock(now){
    raf=0; if(!visible||document.hidden||!view.isConnected) return;
    if(then && now-then < 31){raf=requestAnimationFrame(clock);return;}
    const dt=then?Math.min(60,now-then):0;then=now;
    const paused=figure.closest('.motion-paused') || reduced.matches;
    if(spin&&!paused&&!dragging) state.yaw+=dt*.00040;
    draw(now);
    if(!paused) raf=requestAnimationFrame(clock);
  }
  function schedule(){
    if(raf) cancelAnimationFrame(raf);
    raf=0;then=0;
    if(visible&&view.isConnected&&!document.hidden) raf=requestAnimationFrame(clock);
  }
  function size(){
    const {width,height}=view.getBoundingClientRect();if(!width||!height)return;
    camera.aspect=width/height;camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);draw();
  }
  const resize=new ResizeObserver(size);
  resize.observe(view);
  const exposure=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
  exposure.observe(view);
  const motion=new MutationObserver(schedule);
  motion.observe(figure.closest('.motion-host'),{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',schedule);
  view.addEventListener('pointerdown',e=>{
    if(e.button!==0&&e.button!==2)return;
    manual=true;setSpin(false);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey});
    view.setPointerCapture(e.pointerId);
    if(e.pointerType!=='touch')view.focus({preventScroll:true});
    dragging=true;view.classList.add('orbit-dragging');draw();
  });
  view.addEventListener('pointermove',e=>{
    const last=pointers.get(e.pointerId);if(!last)return;
    const x=e.clientX,y=e.clientY;
    if(pointers.size===2){
      const other=[...pointers.entries()].find(([k])=>k!==e.pointerId)[1];
      const d0=Math.hypot(last.x-other.x,last.y-other.y),d1=Math.hypot(x-other.x,y-other.y);
      if(d0>4&&d1>4)zoom(d0/d1);
      pan((x-last.x)/2,(y-last.y)/2);
    } else if(pointers.size===1) {
      if(mode||last.pan||e.shiftKey)pan(x-last.x,y-last.y);
      else turn(x-last.x,y-last.y);
    }
    pointers.set(e.pointerId,{...last,x,y});draw();
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(type,e=>{
    pointers.delete(e.pointerId);
    if(pointers.size===0){dragging=false;view.classList.remove('orbit-dragging');}
  });
  view.addEventListener('contextmenu',e=>e.preventDefault());
  view.addEventListener('keydown',e=>{
    const dirs={ArrowLeft:[-22,0],ArrowRight:[22,0],ArrowUp:[0,-22],ArrowDown:[0,22]};
    if(!(e.key in dirs)&&!['+','=','-','_','r','R'].includes(e.key))return;
    e.preventDefault();manual=true;setSpin(false);
    if(e.key in dirs)(e.shiftKey||mode?pan:turn)(...dirs[e.key]);
    else if(e.key.toLowerCase()==='r')reset();
    else zoom(['+','='].includes(e.key)?.88:1.14);
    draw();schedule();
  });
  controls.addEventListener('click',e=>{
    const action=e.target.closest('button')?.dataset.orbit;
    if(!action)return;
    if(action==='mode'){
      setMode(!mode);
    } else if(action==='spin') {
      if(reduced.matches)return;
      manual=true;setSpin(!spin);
    } else if(action==='reset') {
      reset();
    } else {
      manual=true;setSpin(false);zoom(action==='in'?.87:1.15);
    }
    draw();schedule();
  });
  const prefs=()=>{
    spinButton.disabled=reduced.matches;
    spinButton.hidden=reduced.matches;
    if(reduced.matches)setSpin(false);
    draw();schedule();
  };
  reduced.addEventListener('change',prefs); prefs();
  renderer.domElement.addEventListener('webglcontextlost',e=>{
    e.preventDefault(); if(raf)cancelAnimationFrame(raf);raf=0; visible=false;
    flat.hidden=false; view.hidden=true; controls.hidden=true; help.hidden=true;
  });
  size();

  return () => {
    visible=false;
    if(raf)cancelAnimationFrame(raf);
    resize.disconnect();
    exposure.disconnect();
    motion.disconnect();
    document.removeEventListener('visibilitychange',schedule);
    reduced.removeEventListener('change',prefs);
    const resources = new Set();
    scene.traverse((object)=>{
      if(object.geometry)resources.add(object.geometry);
      if(object.material){
        if(object.material.map)resources.add(object.material.map);
        resources.add(object.material);
      }
      if(object.isInstancedMesh)resources.add(object);
    });
    resources.forEach((resource)=>resource.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    view.remove(); controls.remove(); help.remove();
    flat.hidden=false;
    figure.setAttribute('aria-hidden','true');
    figure.removeAttribute('aria-label');
  };
}
