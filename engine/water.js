// ── Water: the surface line, the dark below it, and the light on it ──
// A level has water if LEVEL.water is set (the surface's height). LEVEL.waterX=[left,right] limits it to a span;
// LEVEL.surfX=[[left,right],…] draws the surface line only in those spans (a flooded cave, open only in its air pockets);
// LEVEL.lights (neon signs and lamps) are reflected in it; LEVEL.waterBubbles sends bubbles up from the depths.
// Wading, and floating where it's deep (GAME.floats), are in player.js (inLevelWater).
// LEVEL.waterLook={deep, tint, surf:[bright,mid,dark], back(cx,cy,x0,x1,wy), front(...)} sets its colours (dark night
// water if not given); back and front, if given, paint the depths behind everything and the light over it.
// LEVEL.waterHoles(cx,cy) returns [[x,y,w,h],…] on screen: air pockets below the waterline (a dome's planted air),
// left out of everything drawn over the water. waterLook.over(cx,cy), if given, draws after the water, unclipped (a
// pocket's surface).
const WATER_NIGHT={deep:'#03060c', tint:'rgba(6,20,34,0.6)', surf:['#7a9ac8','#3a5478','#1e2e48']};
const waterLook=()=>LEVEL.waterLook||WATER_NIGHT;
function waterSpan(cx){ const X=LEVEL.waterX; return X?[Math.max(0,X[0]-cx),Math.min(VW,X[1]-cx)]:[0,VW]; }
function drawWaterBack(cx,cy){
  const wy=LEVEL.water-cy; if(wy>=VH) return;
  const [x0,x1]=waterSpan(cx); if(x1<=x0) return;
  const W=waterLook(); ctx.fillStyle=W.deep; ctx.fillRect(x0,wy,x1-x0,VH-wy);
  if(W.back) W.back(cx,cy,x0,x1,wy);                 // a level's own depths (e.g. game/shallows-art.js: shDeepWater)
}
// drawn after the darkness: the surface catches neon, so it should read even in shadow
function drawWaterFront(cx,cy){
  const wy=LEVEL.water-cy; if(wy>=VH) return;
  const [x0,x1]=waterSpan(cx); if(x1<=x0) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x0,0,x1-x0,VH);
  if(LEVEL.waterHoles){ for(const [hx,hy,hw,hh] of LEVEL.waterHoles(cx,cy)) ctx.rect(hx,hy,hw,hh); ctx.clip('evenodd'); } else ctx.clip();
  const W=waterLook(); ctx.fillStyle=W.tint; ctx.fillRect(0,wy+1,VW,VH-wy);
  for(const Lt of LEVEL.lights||[]){ const sx=Lt.x-cx; if(sx<-40||sx>VW+40) continue;
    const [r,g,b]=Lt.col, near=Math.max(0,1-Math.abs(LEVEL.water-Lt.y)/260);
    for(let y=1;y<VH-wy;y++){ if(((y+(frame>>3))%3)===0) continue;
      const f=(1-y/36)*near; if(f<=0) break;
      const w=Math.round(6+f*10), ox=Math.round(Math.sin(y*0.9+frame*0.07)*2.5);
      ctx.fillStyle=`rgba(${r},${g},${b},${(f*0.55).toFixed(2)})`; ctx.fillRect(Math.round(sx-w/2+ox),wy+y,w,1); } }
  if(W.front) W.front(cx,cy,x0,x1,wy);              // light and life in the water
  const SX=LEVEL.surfX;                              // (spans where the surface is open: a cave's air pockets; unset, everywhere)
  // (pixels of one colour and height side by side go as one rectangle: the same picture, a tenth of the calls)
  let rx=-1, rn=0, rc='', ry=0;
  const flush=()=>{ if(rn){ ctx.fillStyle=rc; ctx.fillRect(rx,ry,rn,1); rn=0; } };
  for(let x=0;x<VW;x++){ if(SX&&!SX.some(([a,b])=>x+cx>=a&&x+cx<b)){ flush(); continue; }
    const s=Math.sin((x+cx)*0.15+frame*0.05)+Math.sin((x+cx)*0.07-frame*0.03);
    const col=s>1.2?W.surf[0]:s>0.2?W.surf[1]:W.surf[2], y=wy+(s>1.4?-1:0);
    if(rn&&col===rc&&y===ry&&x===rx+rn) rn++; else { flush(); rx=x; rn=1; rc=col; ry=y; } }
  flush();
  if(LEVEL.waterBubbles) for(let k=0;k<10;k++){ const bx=LEVEL.waterX[0]+20+((k*53)%180)-cx, by=wy+VH-((frame*0.4+k*37)%(VH));   // bubbles rising from the deep
    if(by>wy+2){ ctx.fillStyle=k&1?'#8adfff':'#4a8ab8'; ctx.fillRect(Math.round(bx+Math.sin(frame*0.05+k)*2),Math.round(by),1,1); } }
  ctx.restore();
  if(W.over) W.over(cx,cy);
}
