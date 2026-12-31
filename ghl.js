const c=document.getElementById('c'),x=c.getContext('2d');
let W,H;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
const R=(a,b)=>a+Math.random()*(b-a),F=500;
const stars=Array.from({length:180},()=>({x:R(-900,900),y:R(-900,900),z:R(1,1000)}));
const hearts=Array.from({length:22},()=>({x:R(-500,500),y:R(-700,700),z:R(100,900),p:R(0,6)}));
let rockets=[],sparks=[],party=false;

function heart(px,py,s,spin){
  x.save();x.translate(px,py);x.scale(s*Math.cos(spin),s);
  x.beginPath();x.moveTo(0,6);
  x.bezierCurveTo(-14,-4,-7,-15,0,-7);
  x.bezierCurveTo(7,-15,14,-4,0,6);
  x.fill();x.restore();
}
function launch(tx,ty){rockets.push({x:tx,y:H,tx,ty,hue:R(0,360)})}
function explode(r){
  const love=Math.random()<.3,n=90;
  for(let i=0;i<n;i++){
    let vx,vy,vz=0;
    if(love){const t=i/n*Math.PI*2;vx=16*Math.sin(t)**3*.25;vy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.25}
    else{const u=R(-1,1),a=R(0,6.28),q=Math.sqrt(1-u*u),v=R(3,5);vx=q*Math.cos(a)*v;vy=u*v;vz=q*Math.sin(a)*v}
    sparks.push({x:r.x,y:r.y,z:0,vx,vy,vz,life:1,hue:love?345:r.hue});
  }
}
addEventListener('pointerdown',e=>launch(e.clientX,e.clientY));

let t=0;
function frame(){
  t+=.016;