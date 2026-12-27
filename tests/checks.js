let instances=S.children.filter(o=>o.isInstancedMesh), M=new T.Matrix4(),total=0;
for(let b of instances){if(!b.instanceMatrix.array.every(Number.isFinite)||!b.instanceColor.array.every(Number.isFinite))throw Error('invalid matrix');total+=b.count}
console.log('finite',total);
for(let [label,x,y,z,a,b,c] of views){
let pos=V(x,y,z),dir=V(a,b,c).sub(pos).normalize(),hits=[];
for(let o of instances){
let geo=o.geometry;geo.computeBoundingSphere();
let sphere=new T.Sphere(),ray=new T.Ray(pos,dir);
let obj=new T.Mesh(geo,mat),raycast=new T.Raycaster(pos,dir,.01,100);
for(let i=0;i<o.count;i++){
o.getMatrixAt(i,M);sphere.copy(geo.boundingSphere).applyMatrix4(M);if(!ray.intersectsSphere(sphere))continue;
obj.matrixWorld.copy(M);let list=[];obj.raycast(raycast,list);if(list.length)hits.push([+list[0].distance.toFixed(2),geo.type,list[0].point.toArray().map(n=>+n.toFixed(2))])}}
console.log(label,hits.sort((a,b)=>a[0]-b[0])[0]);
}
for(let i of [0,12]){let z=span(i,12);console.log('abutment',z,bridge(z),inPond(0,z,1.048))}
for(let [x,z] of [[-9.85,-4.76],[7.52,-3.28],[-13.62,5.42],[13.52,-1.87],[-6.57,9.25],[8.68,9.1]])if(inPond(x,z,1.048)) console.log('tree in water',x,z)
for(let i=0;i<7;i++){go(i);draw(i*100+100);if(!mirror.projectionMatrix.elements.every(Number.isFinite))throw Error('mirror')}
orbit(3,4,1.12);draw(1000);light.onclick();draw(1100);light.onclick();draw(1200);canvas.ondblclick();console.log('controls',night,auto,dest.toArray())

for(let [x,z,w,d,y,label] of [[0,-10.5,15,6,5.13,'main'],[14.57,-9,6.78,4,4.33,'east'],[-14,-3,6,4,4.13,'west'],[12,5,4,4,4.03,'pond'],[0,15,8,3.6,3.74,'gate'],[17.7,7.35,.7,9.7,3.21,'r'],[-17.7,7.35,.7,9.7,3.21,'l']]){
for(let o of instances.filter(o=>[clump,...plantMat.keys(),twig].includes(o.geometry))){let count=0,example;
for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);let p=V().setFromMatrixPosition(M);if(abs(p.x-x)<w/2+1.45&&abs(p.z-z)<d/2+1.45&&p.y>y-.32&&p.y<y+2.24){count++;example=p.toArray()}}
if(count)console.log(label,o.geometry.type,count,example)}}
let paving=instances.find(o=>o.geometry===cube),bad=0;
for(let i=0;i<paving.count;i++){paving.getMatrixAt(i,M);let p=V().setFromMatrixPosition(M);if(abs(p.y-.313)<.0001){for(let xx of [-.49,.49])for(let zz of [-.49,.49])if(inPond(p.x+xx,p.z+zz,1.048)){console.log('path edge',p.toArray());bad++;break}}}
console.log('edges',bad);
for(let o of instances.filter(o=>o.geometry===twig)){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);let p=V().setFromMatrixPosition(M);if(p.y<.6&&inPond(p.x,p.z,1.048))console.log('wet root',p.toArray())}}
canvas.setPointerCapture=()=>{};
for(let buttons of [1,2]){let old=C.position.clone();canvas.onpointerdown({clientX:2,clientY:11});canvas.onpointermove({clientX:38,clientY:34,buttons});canvas.onpointerup();if(C.position.equals(old))throw Error('drag')}
let old=C.position.distanceTo(aim);canvas.onwheel({preventDefault(){},deltaY:-120});if(C.position.distanceTo(aim)>=old)throw Error('zoom');
console.log('drag, pan, zoom passed')
let n=0;for(let o of S.children)if(o.isMesh&&o.material.isMeshStandardMaterial){let s={...T.ShaderLib.standard,uniforms:{}};o.material.onBeforeCompile(s);if(s.uniforms.roofAxis){n++;if(!s.fragmentShader.includes('dot(vec3(worldP.xz,1.),roofAxis)'))throw Error('axis')}}console.log('tile shaders',n)
function select21(i){go(i);C.position.copy(dest);aim.copy(focus);dest=null;C.lookAt(aim);if(blocked(C.position))throw Error('blocked '+i)}
let obs=[];
for(let o of instances){let geo=o.geometry;geo.computeBoundingSphere();let b=new T.Mesh(geo,mat);
for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);let sphere=geo.boundingSphere.clone().applyMatrix4(M);
if(sphere.center.distanceTo(V(8.58,2.53,4.94))<sphere.radius+10)obs.push([b,sphere,M.clone()])}}
for(let i=0;i<7;i++)select21(i);
for(let sign of [-1,1]){
select21(4);let min=1e3,what;
for(let j=0;j<=30;j++){
if(j)orbit(sign*.5*Math.PI/180/.005,0);
let ray=new T.Raycaster(C.position,aim.clone().sub(C.position).normalize(),.01,5);
for(let [obj,s,m] of obs){if(!ray.ray.intersectsSphere(s))continue;
obj.matrixWorld.copy(m);let list=[];obj.raycast(ray,list);if(list.length&&list[0].distance<min){min=list[0].distance;what=[j/2,obj.geometry.type,list[0].point.toArray()]}}}
console.log('near 15 deg',sign,min,what,C.position.toArray())}
for(let i=0;i<7;i++)for(let sign of [-1,1]){select21(i);for(let n=0;n<400;n++){orbit(sign*4,0);if(blocked(C.position))throw Error('orbit')}
safeMove(V(12,2,3),true);if(blocked(C.position))throw Error('pan')}
console.log('5600 orbit + pan safe')
for(let o of instances.filter(o=>o.geometry===twig)){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);let p=V().setFromMatrixPosition(M);if(p.y<.6&&abs(p.x)<1.6&&p.z<9.3&&p.z>-5)console.log('bridge root',p.toArray())}}
console.log('leaf sprays',instances.filter(o=>plantMat.has(o.geometry)).map(o=>o.count))
let clash={};for(let o of instances.filter(o=>plantMat.has(o.geometry)||o.geometry===twig||stones.includes(o.geometry))){
let name=plantMat.has(o.geometry)?'spray':o.geometry===twig?'stem':'stone';
for(let i=0;i<o.count;i++){
o.getMatrixAt(i,M);let p=V().setFromMatrixPosition(M);
if(Math.abs(p.x)>21||Math.abs(p.z)>21)continue;
let pts=o.geometry.attributes.position,hit=null;
for(let j=0;j<pts.count;j++){let {x,y,z}=V().fromBufferAttribute(pts,j).applyMatrix4(M);
if(y>.35&&y<.98&&abs(x-12)<2.83&&abs(z-5)<2.83)hit='deck';
if(y>.35&&y<.98&&abs(x+14)<3.83&&abs(z+3)<2.83)hit='west';
if(z>-5&&z<9.2&&abs(x)<1.36&&y>0&&y<bridge(z)+.98)hit='bridge';
if(y>.35&&y<.89&&abs(x-12)<2.02&&z>7.8&&z<9.25)hit='step';
if(y>.35&&y<.86&&abs(abs(x)-17.7)<1.14&&z>1.85&&z<12.85)hit='gallery';
if(y>.35&&y<.92&&abs(x-14.57)<4.24&&abs(z+9)<2.84)hit='east';
if(y>.35&&y<.92&&abs(x)<8.34&&abs(z+10.5)<3.84)hit='main';
if(hit)break;
}
if(hit){let k=name+' '+hit;clash[k]=(clash[k]||0)+1;if(clash[k]<=2)console.log(k,p.toArray())}
}}console.log('junctions',clash)
const assertWalk=require('node:assert/strict');
let samples=Array.from({length:1561},(_,i)=>walkPose(i/20)[0]);
let collisions=0;
for(let obj of instances){
 let g=obj.geometry;g.computeBoundingBox();
 for(let j=0;j<obj.count;j++){
 obj.getMatrixAt(j,M);
 let bound=g.boundingBox.clone().applyMatrix4(M).expandByScalar(.18);
 if(bound.min.y>3.3||bound.max.y<1.72||bound.max.x<-.25||bound.min.x>11.38||bound.max.z< -7.4||bound.min.z>22.2)continue;
 let hit=samples.findIndex(v=>bound.containsPoint(v));
 if(hit>=0){if(collisions<4)console.log('obstacle',hit/20,g.type,bound);collisions++}
 }}
console.log('path obstacles',collisions);
assertWalk.equal(collisions,0);
let savedPos=C.position.clone();
beginWalk();assertWalk.ok(touring);
draw(2000);draw(2100);assertWalk.ok(elapsed>0);
pauseWalk.onclick();let hold=elapsed;draw(2300);assertWalk.equal(hold,elapsed);
seek.value=40;seek.oninput();assertWalk.equal(elapsed,40);
pace.onclick();assertWalk.equal(speeds[speedIndex],1.5);
pauseWalk.onclick();draw(2400);assertWalk.ok(elapsed>40);
light.onclick();assertWalk.ok(touring);light.onclick();
updateWalk(duration);assertWalk.ok(paused);pauseWalk.onclick();assertWalk.equal(elapsed,0);assertWalk.ok(!paused);
endWalk();assertWalk.ok(C.position.equals(savedPos));assertWalk.equal(C.fov,47);
beginWalk();go(4);assertWalk.ok(!touring);assertWalk.ok(dest);
console.log('FPV controls OK');
const floors=[],unitStep=new T.Mesh(cube,mat);
for(let obj of instances.filter(o=>o.geometry===cube))for(let i=0;i<obj.count;i++){
 obj.getMatrixAt(i,M);let box3=cube.boundingBox.clone().applyMatrix4(M);
 if(box3.max.y<.3||box3.min.y>1.5||box3.max.x<0||box3.min.x>11.1)continue;
 floors.push([M.clone(),box3])
}
let heights=[];
for(let p of samples){
 // 石板间有 2 mm 接缝，用脚底前后各 2 cm 的采样点复核。
 let hits=[],step;
 for(let dz of [0,.02,-.02]){
 let ray=new T.Raycaster(p.clone().add(V(0,0,dz)),V(0,-1,0),0,2.1);
 for(let [m,bounds] of floors)if(ray.ray.intersectsBox(bounds)){unitStep.matrixWorld.copy(m);unitStep.raycast(ray,hits)}
 step=hits.length?Math.min(...hits.map(h=>h.distance)):p.y-.31;
 if(hits.length)break;
 }
 if(!hits.length&&inPond(p.x,p.z,1.048))throw Error('Unsupported over water '+p.toArray());
 heights.push(step)
}
console.log('eye-to-floor range',Math.min(...heights),Math.max(...heights));
assertWalk.ok(Math.min(...heights)>1.38&&Math.max(...heights)<1.8);
// 自由探索回归
const keyDown23=code=>onkeydown({code,key:code,preventDefault(){}}),up23=code=>onkeyup({code});
function advance23(time){for(let j=0;j<Math.round(time*60);j++)roamStep(1/60)}
function place23(x,z){spawn();Object.assign(player,{x,z,y:terrain(x,z),eye:terrain(x,z)+1.59})}
let before23=C.position.clone();
explore();assertWalk.ok(roaming&&!touring);
keyDown23('KeyW');advance23(1);assertWalk.ok(Math.abs(player.z-19.62)<.01);
keyDown23('ShiftLeft');advance23(1);assertWalk.ok(Math.abs(player.z-14.97)<.01);
advance23(2.75);assertWalk.ok(player.y>1.43);
advance23(3);assertWalk.ok(player.z< -7.4&&player.z> -7.85&&player.y===.88);
console.log('gate, bridge, stairs',player.z,player.y);
place23(0,2.1);keyDown23('KeyD');keyDown23('ShiftLeft');jump();advance23(1);assertWalk.ok(player.x>.7&&player.x<.78&&player.land);
spawn();keyDown23('Space');advance23(.28);let vy23=player.vy;up23('Space');keyDown23('Space');assertWalk.equal(player.vy,vy23);
assertWalk.ok(player.y>.9);advance23(.6);assertWalk.ok(player.land&&player.y===.352);
place23(0,16.8);jump();advance23(.2);assertWalk.ok(player.eye<2.56);advance23(.8);assertWalk.ok(player.land);
place23(4,11.52);keyDown23('KeyW');keyDown23('ShiftLeft');advance23(2);assertWalk.ok(!inPond(player.x,player.z,1.08)&&player.z<10.9);
place23(11.08,11.44);keyDown23('KeyW');advance23(3.5);assertWalk.equal(player.y,.88);
place23(17.7,14);keyDown23('KeyW');advance23(3);assertWalk.equal(player.y,.67);
keyDown23('KeyR');assertWalk.equal(player.z,21.4);
keyDown23('KeyW');onblur();assertWalk.equal(keys.size,0);
look(80,-40);assertWalk.ok(player.yaw>0&&player.pitch>0);
keyDown23('Escape');assertWalk.ok(!roaming&&C.position.equals(before23)&&C.fov===47);
explore();beginWalk();assertWalk.ok(touring&&!roaming);endWalk();explore();go(0);assertWalk.ok(!roaming&&dest);
console.log('Free exploration tests passed');

// 多指并用与手势取消。采用真实场景和相机，模拟 Pointer Events。
function finger(id,x,y){return {pointerType:'touch',pointerId:id,clientX:x,clientY:y,preventDefault(){}}}
canvas.setPointerCapture=()=>{};
explore();
pad.onpointerdown(finger(1,60,60));pad.onpointermove(finger(1,60,58));
assertWalk.equal(stick.f,0);
pad.onpointermove(finger(1,60,40));assertWalk.ok(stick.f>0&&stick.f<1);
pad.onpointermove(finger(1,60,-40));assertWalk.equal(stick.f,1);
advance23(.5);assertWalk.ok(Math.abs(player.z-20.51)<.02);
canvas.onpointerdown(finger(2,930,260));canvas.onpointermove(finger(2,985,221));
assertWalk.ok(player.yaw>0&&player.pitch>0&&stick.f===1);
runBtn.onpointerdown(finger(3,0,0));assertWalk.ok(sprint);
jumpBtn.onpointerdown(finger(4,0,0));advance23(.2);
assertWalk.ok(player.y>.82&&!player.land&&player.z<19.7&&player.x>.2);
jumpBtn.onpointerup(finger(4,0,0));canvas.onpointerup(finger(2,985,221));
assertWalk.ok(looking===null&&stick.f===1&&sprint);
pad.onpointercancel(finger(1,0,0));assertWalk.ok(stick.f===0&&stick.x===0);
advance23(.7);assertWalk.ok(player.land);
runBtn.onpointerdown(finger(3,0,0));assertWalk.ok(!sprint);
pad.onpointerdown(finger(7,60,0));canvas.onpointerdown(finger(8,780,250));onblur();
assertWalk.ok(stick.id===null&&looking===null&&!fingers.size);
leave();go(0);C.position.copy(dest);aim.copy(focus);dest=null;
let oldView=C.position.clone();
canvas.onpointerdown(finger(5,220,180));canvas.onpointermove(finger(5,235,180));
assertWalk.ok(C.position.distanceTo(oldView)>.1);
const priorDistance=C.position.distanceTo(aim),priorCenter=aim.clone();
canvas.onpointerdown(finger(6,365,180));canvas.onpointermove(finger(6,410,180));
assertWalk.ok(C.position.distanceTo(aim)<priorDistance&&aim.distanceTo(priorCenter)>.01);
canvas.onlostpointercapture(finger(5,235,180));canvas.onpointerup(finger(6,410,180));
assertWalk.equal(fingers.size,0);
beginWalk();canvas.onpointerdown(finger(1,520,200));assertWalk.equal(fingers.size,0);endWalk();
console.log('Touch controls OK');
