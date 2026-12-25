// Hero sprite generator: hand-drawn head/torso + posed limbs, auto-outlined.
const HERO_PAL = {
  k:'#0c0a14',
  // his glass helmet, now gold (the bible): the tie to Immortal. Gold-tinted glass, a gold rim and a pale gold glint; his
  // face is seen through the glass, so it takes the tint too (untinted, the gold glass read as hair). Scott's choice, over
  // a gold rim on dark glass (Visual Dictionary: Barnes)
  1:'#5a3e12', 2:'#a07828', 3:'#c89030', 4:'#ffd060', w:'#fff8ec', x:'#ffe8a0',
  5:'#8a5a2a', 6:'#d8a868', e:'#120c18',
  a:'#687286', b:'#a8b2c4', c:'#e2e8f2',
  A:'#3c4456', B:'#5e687c', C:'#848ea4',
  // the suit's trim (chest panel, gloves, boots), HB2's orange now bronze: the family's silver and bronze (Visual Dictionary: Colour)
  o:'#a0662a', O:'#cd8a3c', y:'#e8c08a',
  r:'#6a3e18', R:'#8a5424',
  q:'#262c3c', m:'#6a7890', n:'#b8c8d8',
  p:'#485266', P:'#7a86a0', l:'#5aff8a',
};
const HW = 26, HH = 31, BODY_X = 4, BODY_Y = 5, SOLE = 28;   // 3px of headroom: long-legged poses lift the body, and the helmet's crown used to be clipped off

// glass bowl helmet (reflection arc upper-left, moonlit rim right) + suit & backpack
const BODY = [
  '.....334433.....',
  '....3xw22223....',
  '...3wx2222224...',
  '...3x22156624...',
  '...3221566e64...',
  '...3221566664...',
  '...3221155624...',
  '....32211124....',
  '.....mnnnnm.....',
  '..pPPkbcccb.....',
  '..pPlkbbcccb....',
  '..pPPkabOOcb....',
  '..pPPkaboobb....',
  '..ppPkabbbcb....',
  '...pkqqqqqqq....',
  '.....aabbbbb....',
  '.....abbbbbb....',
];

const LIMB = {
  nearLeg: {lo:'a',mid:'b',hi:'c', blo:'q',bmid:'o',bhi:'O'},
  farLeg:  {lo:'A',mid:'B',hi:'C', blo:'q',bmid:'r',bhi:'R'},
  nearArm: {lo:'a',mid:'b',hi:'c', skin:'O',skinHi:'y'},
  farArm:  {lo:'A',mid:'B',hi:'C', skin:'r',skinHi:'R'},
};
const THIGH = 4.6, SHIN = 4.6, UPPER = 4.0, FORE = 3.6;

function mkLayer(){ return new Map(); }
function put(L,x,y,c){ x=Math.round(x); y=Math.round(y); if(x>=0&&y>=0&&x<HW&&y<HH) L.set(y*HW+x,c); }

function seg(L,x0,y0,ang,len,w,lo,mid,hi){
  const r=ang*Math.PI/180, dx=Math.sin(r), dy=Math.cos(r);
  const px=dy, py=-dx, h=(w-1)/2, n=Math.ceil(len*4);
  for(let i=0;i<=n;i++){
    const t=i/n, cx=x0+dx*len*t, cy=y0+dy*len*t;
    for(let o=-h;o<=h;o+=0.5) put(L,cx+px*o,cy+py*o,mid);
  }
  for(let i=0;i<=n;i++){
    const t=i/n, cx=x0+dx*len*t, cy=y0+dy*len*t;
    if(h>0){ put(L,cx+px*h,cy+py*h,hi); put(L,cx-px*h,cy-py*h,lo); }
  }
  return [x0+dx*len, y0+dy*len];
}

function legEnd(hx,hy,thigh,knee){
  const r1=thigh*Math.PI/180, r2=(thigh-knee)*Math.PI/180;
  return [hx+Math.sin(r1)*THIGH+Math.sin(r2)*SHIN, hy+Math.cos(r1)*THIGH+Math.cos(r2)*SHIN];
}

function drawLeg(L,hx,hy,thigh,knee,C){
  const [kx,ky]=seg(L,hx,hy,thigh,THIGH,3,C.lo,C.mid,C.hi);
  const sa=thigh-knee;
  seg(L,kx,ky,sa,SHIN*0.55,3,C.lo,C.mid,C.hi);
  const r=sa*Math.PI/180;
  const bx=kx+Math.sin(r)*SHIN*0.55, by=ky+Math.cos(r)*SHIN*0.55;
  const [ax,ay]=seg(L,bx,by,sa,SHIN*0.45,3,C.blo,C.bmid,C.bhi);
  const X=Math.round(ax), Y=Math.round(ay);
  for(let x=X-1;x<=X+2;x++) put(L,x,Y+1,C.bmid);
  put(L,X+1,Y,C.bmid); put(L,X+2,Y+1,C.bhi); put(L,X-1,Y+1,C.blo);
}

function drawArm(L,sx,sy,arm,elbow,C){
  const [ex,ey]=seg(L,sx,sy,arm,UPPER,3,C.lo,C.mid,C.hi);
  const fa=arm+elbow;
  const [wx,wy]=seg(L,ex,ey,fa,FORE,2,C.lo,C.mid,C.hi);
  const r=fa*Math.PI/180;
  put(L,wx,wy,C.skin); put(L,wx+Math.sin(r),wy+Math.cos(r),C.skin);
  put(L,wx+Math.sin(r)+Math.cos(r)*0.8,wy+Math.cos(r)-Math.sin(r)*0.8,C.skinHi);
}

// pack: something worn over the backpack, as rows laid over BODY from row pack.r0 ('.' = see-through), so a
// game can dress him (HOMEBOUND 2: Jelly wrapped over his pack). crawl: on all fours, his torso (BODY rows 8 on)
// turned to lie along the ground, backpack up, with the helmet kept upright in front, looking ahead.
const FACE_DOWN=['...3x22222224...','...3221155624...','...3221566664...','...3221566e64...','....32156624....'];   // (BODY rows 3-7, his face tipped to the ground)
function drawBody(L,ox,oy,pack,crawl,head,down){
  const rows=BODY.map((r,y)=>(down&&FACE_DOWN[y-3]||r).split(''));
  if(pack) pack.rows.forEach((row,i)=>{ for(let x=0;x<row.length;x++) if(row[x]!=='.'){ (rows[pack.r0+i]=rows[pack.r0+i]||[])[x]=row[x]; } });
  if(!crawl&&head){ const [hx,hy]=head;                                                     // his head hung: the helmet (rows 0-7)
    rows.forEach((row,y)=>{ if(y>=8) row.forEach((ch,x)=>{ if(ch&&ch!=='.') put(L,x+ox,y+oy,ch); }); });   // moved forward and down,
    rows.forEach((row,y)=>{ if(y<8) row.forEach((ch,x)=>{ if(ch&&ch!=='.') put(L,x+ox+hx,y+oy+hy,ch); }); }); return; }   // over his collar
  if(!crawl){ rows.forEach((row,y)=>row.forEach((ch,x)=>{ if(ch&&ch!=='.') put(L,x+ox,y+oy,ch); })); return; }
  rows.forEach((row,y)=>row.forEach((ch,x)=>{ if(y>=8&&ch&&ch!=='.') put(L,ox+16-y,oy+x,ch); }));   // the torso, neck to the front
  const hx=ox+HELM_BACK;                                                                    // the helmet, upright, over the neck,
  const helm=[]; [...BODY.slice(0,8),CHIN].forEach((row,y)=>{ for(let x=0;x<row.length;x++) if(row[x]!=='.') helm.push([hx+x,oy+1+y,row[x]]); });
  const inHelm=new Set(helm.map(([x,y])=>x+','+y));                                     // its own outline, so it stands
  for(const [x,y] of helm) for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])            // clear of her and the pack
    if(!inHelm.has((x+dx)+','+(y+dy))&&L.has((y+dy)*HW+x+dx)) put(L,x+dx,y+dy,'k');
  for(const [x,y,ch] of helm) put(L,x,y,ch);
}
const HELM_BACK=3;                 // how far forward the crawling helmet sits (more = head further out; 5 looked off his shoulders)
const CHIN='.....334433.....';     // closing the glass under it, as the crown closes it on top

function composite(layers){
  const g=new Array(HW*HH).fill(null);
  for(const L of layers){
    for(const k of L.keys()){
      const x=k%HW, y=(k/HW)|0;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nx=x+dx, ny=y+dy;
        if(nx<0||ny<0||nx>=HW||ny>=HH) continue;
        if(!L.has(ny*HW+nx)) g[ny*HW+nx]='k';
      }
    }
    for(const [k,c] of L) g[k]=c;
  }
  return g;
}

// pose: n/f = [thigh,knee] (deg, + = forward), nArm/fArm = [shoulder,elbow]
function renderPose(p, fixedYOff, pack){
  const lean=p.lean||0;
  const hipN=[BODY_X+8+lean, BODY_Y+16], hipF=[BODY_X+7+lean, BODY_Y+16];
  let yOff=fixedYOff;
  if(yOff===undefined){
    const a=legEnd(hipN[0],hipN[1],p.n[0],p.n[1]), b=legEnd(hipF[0],hipF[1],p.f[0],p.f[1]);
    yOff=SOLE-(Math.max(Math.round(a[1]),Math.round(b[1]))+1);
  }
  const fA=mkLayer(), fL=mkLayer(), body=mkLayer(), nL=mkLayer(), nA=mkLayer();
  drawArm(fA,BODY_X+7+lean,BODY_Y+10+yOff,p.fArm[0],p.fArm[1],LIMB.farArm);
  drawLeg(fL,hipF[0],hipF[1]+yOff,p.f[0],p.f[1],LIMB.farLeg);
  drawBody(body,BODY_X+lean,BODY_Y+yOff,pack,false,p.head,p.down);
  drawLeg(nL,hipN[0],hipN[1]+yOff,p.n[0],p.n[1],LIMB.nearLeg);
  drawArm(nA,BODY_X+8+lean,BODY_Y+10+yOff,p.nArm[0],p.nArm[1],LIMB.nearArm);
  return {grid:composite([fA,fL,body,nL,nA]), yOff};
}

const RUN_THIGH=[38,20,0,-22,-38,-15,15,35];
const RUN_KNEE =[ 8,25,20,15, 30,85,100,45];
function runPose(i){
  const j=(i+4)%8, nt=RUN_THIGH[i], ft=RUN_THIGH[j];
  const arm=t=>{ const a=-t*1.15; return [a, a>0?45+a*0.6:25]; };
  return {lean:1, n:[nt,RUN_KNEE[i]], f:[ft,RUN_KNEE[j]], nArm:arm(nt), fArm:arm(ft)};
}

const HERO_POSES = {
  idle: {n:[4,3], f:[-4,3], nArm:[6,12], fArm:[-6,8]},
  jump: {n:[45,85], f:[-12,45], nArm:[140,25], fArm:[-40,50]},
  fall: {n:[18,25], f:[-25,40], nArm:[100,15], fArm:[-70,25]},
  hang: {n:[10,18], f:[-8,24], nArm:[140,25], fArm:[-145,-20]},
  dive: {n:[2,2], f:[-2,3], nArm:[-6,4], fArm:[-12,6]},   // legs straight together, arms tight back along his sides (turned head down: a gannet's dive)
  // reaching out for something he can't get to: the arm coming up, then out, his weight on the front foot (a level asks for it: LEVEL.pose)
  reach0: {n:[8,6], f:[-8,5], nArm:[34,34], fArm:[-14,12]},
  reach1: {lean:1, n:[17,14], f:[-17,6], nArm:[68,6], fArm:[-30,18]},
  // his shoulder to something heavy: both arms out, head down, and his legs driving, one and then the other
  push0: {lean:2, head:[1,2], n:[34,34], f:[-34,8], nArm:[62,24], fArm:[74,14]},
  push1: {lean:2, head:[1,2], n:[10,16], f:[-14,34], nArm:[60,28], fArm:[72,18]},
  push2: {lean:2, head:[1,2], n:[-34,8], f:[34,34], nArm:[62,24], fArm:[74,14]},
  push3: {lean:2, head:[1,2], n:[-14,34], f:[10,16], nArm:[60,28], fArm:[72,18]},
  // sinking through water: arms floating up and out, legs trailing loose, two frames to sway between
  sink0: {lean:-1, n:[16,40], f:[-4,30], nArm:[115,40], fArm:[-110,-45]},
  sink1: {lean:-1, n:[8,30], f:[-12,42], nArm:[100,55], fArm:[-125,-30]},
};
for(let i=0;i<8;i++) HERO_POSES['run'+i]=runPose(i);
// crouching, and the two steps of crawling along crouched (the body drops as the knees fold)
HERO_POSES.crouch0={lean:1, n:[85,150], f:[55,135], nArm:[55,45], fArm:[25,50]};
HERO_POSES.crouch1={lean:1, n:[55,135], f:[85,150], nArm:[35,50], fArm:[45,45]};
// sat on the ground, knees up, arms round them (a level asks for it: LEVEL.pose)
HERO_POSES.sit={lean:-1, n:[112,112], f:[104,108], nArm:[58,38], fArm:[50,42], head:[2,2], down:true};
HERO_POSES.doze={...HERO_POSES.sit, lean:0, head:[3,4]};      // and asleep like that, his head on his knees
// sliding on his hip: one leg out in front, the other tucked, an arm trailing (engine/player.js: Sliding)
HERO_POSES.slide={lean:-2, n:[84,2], f:[104,96], nArm:[-58,-12], fArm:[62,20]};
// out of his depth, upright: legs scissoring slowly, arms sculling; and the lean into a swim (engine/player.js: Swimming)
[[16,-10],[6,-2],[-8,14],[4,4]].forEach(([a,b],i)=>{ HERO_POSES['tread'+i]={n:[a,24], f:[b,28], nArm:[[72,60,50,60][i],24], fArm:[[-50,-60,-70,-60][i],-14]}; });
HERO_POSES.swimUp={lean:2, n:[-22,34], f:[-38,26], nArm:[84,10], fArm:[60,24]};
// carrying something in both hands at his chest (c_ + the pose it's carried in): the legs as ever, the arms
// forward and bent, hands together in front (a game draws the thing between them: CARRY_HANDS)
for(const k of Object.keys(HERO_POSES)) if(/^(idle|jump|fall|run\d)$/.test(k)) HERO_POSES['c_'+k]={...HERO_POSES[k], nArm:[30,70], fArm:[24,76]};

// head bowed, looking at something on the ground in front of him, standing or walking (b_ + the pose; a level asks for it: LEVEL.pose)
for(const k of Object.keys(HERO_POSES)) if(/^(idle|run\d)$/.test(k)) HERO_POSES['b_'+k]={...HERO_POSES[k], lean:(HERO_POSES[k].lean||0)+1, head:[2,2], down:true};

// crawling on hands and knees (i = 0..3, the step): body lying forward, arms down to the hands, knees on the
// ground with the shins trailing behind. About CRAWL_TOP px from the ground to the top of the back.
function renderCrawl(i, pack){
  const ox=6, oy=12;                                       // where the turned body sits in the frame
  const sw=[-14,0,14,0][i], lf=[0,14,0,-14][i];            // the step: arms and legs move in turn, near against far
  const sh=[ox+6, oy+8], hip=[ox+1, oy+10];                // shoulder (behind the neck) and hip, on the belly side
  const fA=mkLayer(), fL=mkLayer(), body=mkLayer(), nL=mkLayer(), nA=mkLayer();
  drawArm(fA, sh[0]+1, sh[1], -12-sw*0.7, 40, LIMB.farArm);
  drawLeg(fL, hip[0]+1, hip[1], -lf, 90-lf, LIMB.farLeg);
  drawBody(body, ox, oy, pack, true);
  drawLeg(nL, hip[0], hip[1], lf, 90+lf, LIMB.nearLeg);
  drawArm(nA, sh[0], sh[1], -12+sw*0.7, 40, LIMB.nearArm);
  return composite([fA,fL,body,nL,nA]);
}

// swimming: lying along the water, helmet up, arms out in front, legs straight out behind and kicking (i = 0..3)
const SWIM_BOOTS=[0,12,6,17];                              // where his boots are in it (x, y, w, h), facing right: for a game that lights them
function renderSwim(i, pack){
  const ox=10, oy=6, k=[13,3,-13,-3][i], sh=[ox+6, oy+9], hip=[ox+1, oy+10];
  const fA=mkLayer(), fL=mkLayer(), body=mkLayer(), nL=mkLayer(), nA=mkLayer();
  drawArm(fA, sh[0]+1, sh[1], 78-k*0.4, 14, LIMB.farArm);
  drawLeg(fL, hip[0], hip[1], -78-k, 8+Math.max(0,k), LIMB.farLeg);
  drawBody(body, ox, oy, pack, true);
  drawLeg(nL, hip[0], hip[1]+1, -78+k, 8+Math.max(0,-k), LIMB.nearLeg);
  drawArm(nA, sh[0], sh[1]+1, 66+k*0.4, 18, LIMB.nearArm);
  return composite([fA,fL,body,nL,nA]);
}

function gridToCanvas(grid,flip){
  const cv=document.createElement('canvas'); cv.width=HW; cv.height=HH;
  const g=cv.getContext('2d');
  grid.forEach((c,k)=>{ if(!c) return; const x=k%HW, y=(k/HW)|0; g.fillStyle=HERO_PAL[c]; g.fillRect(flip?HW-1-x:x,y,1,1); });
  return cv;
}

function buildHeroSprites(pack){
  const idleY=renderPose(HERO_POSES.idle).yOff;
  const out={};
  for(const [name,p] of Object.entries(HERO_POSES)){
    const air=/^(c_)?(jump|fall)$/.test(name)||name==='hang'||name==='dive'||/^sink/.test(name);
    const {grid}=renderPose(p, air?idleY:undefined, pack);
    out[name+'R']=gridToCanvas(grid,false);
    out[name+'L']=gridToCanvas(grid,true);
  }
  for(let i=0;i<4;i++){ const g=renderCrawl(i,pack); out['crawl'+i+'R']=gridToCanvas(g,false); out['crawl'+i+'L']=gridToCanvas(g,true); }
  for(let i=0;i<4;i++){ const g=renderSwim(i,pack), [x,y,w,h]=SWIM_BOOTS; Object.assign(out['swim'+i+'R']=gridToCanvas(g,false),{boots:[x,y,w,h]}); Object.assign(out['swim'+i+'L']=gridToCanvas(g,true),{boots:[HW-x-w,y,w,h]}); }
  return out;
}
