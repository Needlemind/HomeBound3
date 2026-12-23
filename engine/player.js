// ── The player: collisions, movement, and drawing him ──

function ov(ax,ay,aw,ah,bx,by,bw,bh){return ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by;}

// move a box by its speed against LEVEL.colliders: solid blocks stop it on every side, platforms only from above
function step(e){
  let{x,y,vx,vy,w,h}=e;
  let grnd=false, on='';
  const px0=x, py0=y;
  x+=vx;
  for(const p of LEVEL.colliders){
    if(p.t!=='g') continue;
    if(ov(x,y+1,w,h-2,p.x,p.y,p.w,p.h)){
      // only push back out the side we came in from; never snap across a big block
      if(vx>0&&px0+w<=p.x+0.01){ x=p.x-w; vx=0; }
      else if(vx<0&&px0>=p.x+p.w-0.01){ x=p.x+p.w; vx=0; }
    }
  }
  const prevBottom=y+h;
  y+=vy;
  for(const p of LEVEL.colliders){
    if(x+w<=p.x||x>=p.x+p.w) continue;
    if(p.t==='g'){
      if(ov(x,y,w,h,p.x,p.y,p.w,p.h)){
        if(prevBottom<=p.y+1){ y=p.y-h; vy=0; grnd=true; on='g'; }          // landed on top
        else if(py0>=p.y+p.h-1){ y=p.y+p.h; vy=Math.max(vy,0); }            // bumped a ceiling
        else {                                                             // already inside: out the nearest way
          const L=x+w-p.x, R=p.x+p.w-x, U=y+h-p.y, Dn=p.y+p.h-y, m=Math.min(L,R,U,Dn);
          if(m===U){ y=p.y-h; vy=0; grnd=true; on='g'; } else if(m===Dn){ y=p.y+p.h; } else if(m===L){ x=p.x-w; vx=0; } else { x=p.x+p.w; vx=0; }
        }
      }
    } else if(!e.drop && vy>=0 && prevBottom<=p.y && y+h>=p.y){
      y=p.y-h; vy=0; grnd=true; on='p';
    }
  }
  // walking down a slope (colliders marked slope: dunes built of 1px steps) he stays on the ground, not hopping
  // off each step. Going up needs nothing: a 1px rise is stepped onto by the landing check above.
  if(e.grnd&&!grnd&&vy>=0){ let best=null;
    for(const p of LEVEL.colliders) if(p.slope&&x+w>p.x&&x<p.x+p.w&&p.y>=y+h-0.01&&p.y<=y+h+2&&(best===null||p.y<best)) best=p.y;
    if(best!==null){ y=best-h; vy=0; grnd=true; on='g'; } }
  return{x,y,vx,vy,grnd,on};
}

// is he in the level's water? (LEVEL.water: the surface's height; LEVEL.waterX: [left,right] if it doesn't fill the width)
// Floating: GAME.floats = how deep his feet hang when he's out of his depth. A game that sets it has no underwater: he never sinks past that, treads water, and can
// jump from it as he would wading. Water shallower than that he wades in, as ever. Unset, water drags him down slowly (HOMEBOUND 2's way).
const inLevelWater=()=>!!LEVEL.water&&P.y+P.h>LEVEL.water+6&&(!LEVEL.waterX||(P.x+5>LEVEL.waterX[0]&&P.x+5<LEVEL.waterX[1]));

// ── Crouching and hiding ──
// Down on solid ground crouches him (on a platform, Down still drops through it). Crouched he is CROUCH_H tall,
// creeps at under half speed and can't jump, so he can crawl through low gaps; he stands again when Down is let
// go, if there's room above him. A level's hiding places are LEVEL.hides=[{x,y,w,h}] (weed, a rock's shadow):
// crouched wholly inside one, he is hidden (isHidden()), and whatever the level has watching can ignore him.
function canStand(){ const d=STAND_H-P.h; if(d<=0) return true;
  for(const p of LEVEL.colliders) if(p.t==='g'&&ov(P.x,P.y-d,P.w,d,p.x,p.y,p.w,p.h)) return false; return true; }
function setCrouch(on){
  if(on&&!P.crouch){ P.y+=P.h-CROUCH_H; P.h=CROUCH_H; P.crouch=true; }
  else if(!on&&P.crouch){ P.y-=STAND_H-P.h; P.h=STAND_H; P.crouch=false; }
}
// Sliding: Down at speed, in a level with LEVEL.slide = {from, keep, min, max, roll, stop}. As fast as `from` or faster he goes down
// on his hip and carries on, as low as a crouch: losing a little speed each frame (`keep`), gaining it downhill (`roll`, up to `max`).
// He's up again when Down's let go (but not before `min` frames, so a tap is enough), or with a jump; under something too low to
// stand beneath he keeps all his speed, so he always comes out the other side. Slower than `stop`, he's just crouching. P.slide counts it.
function slideStart(v){ P.slide=1; P.slideV=v; P.slideY=P.y+P.h; SND.sfx('slide'); }
// Skimming: across the level's water like a flat stone, in a level with LEVEL.skim = {from, keep, hop:[a,b], grav, stop, leap}. Sliding into the water (or
// coming down on it with Down held) at `from` or faster, he bounces: up at a + b × his speed, falling back at `grav`, keeping `keep` of his speed each time, so
// the hops get shorter and quicker as he slows. Slower than `stop`, he's in it, and wading. Jump, while he's low, is a proper leap (`leap`) off the water; the
// other way brakes him. On ground again he's sliding, then running. P.skim counts his bounces, from 1. The level's behaviour can have onSkim(x, speed, bounces),
// at each, and skimOn(on): true if what he's landed on bounces him too (it can change P.skimV first).
const overWater=()=>!!LEVEL.water&&(!LEVEL.waterX||(P.x+5>LEVEL.waterX[0]&&P.x+5<LEVEL.waterX[1]));
function skimBounce(B,up){ const S=LEVEL.skim; P.skimV*=S.keep; const v=Math.abs(P.skimV); P.skim++; P.skimUp=false; P.vx=P.skimV; P.vy=-(up||S.hop[0]+S.hop[1]*v); P.grnd=false; if(B.onSkim) B.onSkim(P.x+5,v,P.skim); }
function skimStep(B,down,pushed){ const S=LEVEL.skim, y=P.y+P.h; if(!S||P.push>0){ P.skim=0; return; }
  if(P.skim){
    if(P.vx===0||pushed===0){ P.skim=0; P.runT=0; return; }                                       // into something
    if(P.grnd){ if(B.skimOn&&B.skimOn(P.on)){ skimBounce(B); return; } const v=P.skimV; P.skim=0; if(Math.abs(v)>=LEVEL.slide.stop&&P.crouch){ P.slide=1; P.slideV=v; P.slideY=y; } return; }
    if(P.vy>=0&&y>=LEVEL.water&&overWater()){ if(Math.abs(P.skimV)<S.stop){ P.skim=0; P.runT=0; if(canStand()) setCrouch(false); return; } P.y=LEVEL.water-P.h; skimBounce(B); } }
  else if(!P.wet&&(P.slide||down&&!P.grnd&&P.vy>=0)&&Math.abs(P.vx)>=S.from&&y>=LEVEL.water&&y<LEVEL.water+12&&overWater()){
    setCrouch(true); P.y=LEVEL.water-P.h; P.skimV=P.slide?P.slideV:P.vx; P.slide=0; P.skim=1; skimBounce(B); } }
const isHidden=()=>P.crouch&&(LEVEL.hides||[]).some(h=>P.x+1>=h.x&&P.x+P.w-1<=h.x+h.w&&P.y>=h.y-2&&P.y+P.h<=h.y+h.h+2);

// how much he's running: 0 (a walk) to 1 (full speed), eased in
// A level's pace, L.pace = {walk, run, delay, ramp}, all optional: walk scales his walking speed (1 = as
// HOMEBOUND), run is how much faster full running is (0.5 = half as fast again; 0 = he never runs), delay and
// ramp are frames before the run starts and to reach it. Unset, the RUN_* defaults in core.js.
const pace=()=>{ const L=LEVEL.pace||{}; return {walk:L.walk??1, run:L.run??RUN_MAX, delay:L.delay??RUN_DELAY, ramp:L.ramp??RUN_RAMP}; };
const runAmount=()=>{ const p=pace(); if(p.run<=0) return 0; const u=Math.max(0,Math.min(1,(P.runT-p.delay)/Math.max(1,p.ramp))); return u*u*(3-2*u); };
const paceNow=()=>{ const p=pace(); return p.walk*(1+p.run*runAmount()); };   // his speed against a HOMEBOUND walk

// one frame of walking, jumping, falling, wading and floating. B is the level's behaviour, which can change
// the ground (onIce), the speed (speed), push him (wind), claim the Down key (downTaken) or prepare the
// colliders (beforeStep). Each ability gets its say along the way (see abilities.js).
function movePlayer(B){
  let moving=false;
  const inWater=!P.skim&&inLevelWater();
  if(inWater&&!P.wet){ P.wet=true; burst(P.x+5,LEVEL.water,'#6a9ac8',12); burst(P.x+5,LEVEL.water,'#c8e8ff',6); SND.sfx('splash');
    abilities('onEnterWater'); }
  else if(!inWater&&P.y+P.h<LEVEL.water) P.wet=false;
  let spd=WALK; for(const a of ABILITIES) if(a.walk) spd=a.walk(spd);
  spd=spd*(inWater?P.afloat&&GAME.swim||0.5:1)*(P.crouch?0.45:1)*(B.speed?B.speed():1);
  // running (core.js): build up while he keeps on one way; on the ground stopping resets it, in the air he keeps it
  { const dir=(K['ArrowLeft']||K['KeyA'])?-1:(K['ArrowRight']||K['KeyD'])?1:0;
    if((P.slide||P.skim)&&!inWater&&P.push<=0) ;                                      // (a slide keeps the run he had)
    else if(inWater||P.crouch||P.push>0||dir!==P.runDir||(P.grnd&&!dir)) P.runT=0;
    else if(P.grnd) P.runT++;
    if(dir) P.runDir=dir;
    spd*=paceNow(); }
  const ice=B.onIce&&B.onIce();
  if(P.push>0){ P.push--; P.vx=P.pushV; }
  else if(P.skim){ if(P.skimV>0?(K['ArrowLeft']||K['KeyA']):(K['ArrowRight']||K['KeyD'])) P.skimV*=0.95; P.vx=P.skimV; }
  else if(P.slide){ const S=LEVEL.slide, s=Math.sign(P.slideV), y=P.y+P.h, back=s>0?(K['ArrowLeft']||K['KeyA']):(K['ArrowRight']||K['KeyD']);
    let v=Math.abs(P.slideV); if(S&&canStand()) v=(v+Math.max(0,Math.min(2,y-P.slideY))*S.roll)*(back?0.9:S.keep);
    P.slideY=y; P.slide++; P.vx=P.slideV=s*Math.min(v,S?S.max:v); }
  else if(K['ArrowLeft']||K['KeyA']){P.vx=ice?P.vx+(-spd-P.vx)*0.05:-spd;P.dir=-1;moving=true;}
  else if(K['ArrowRight']||K['KeyD']){P.vx=ice?P.vx+(spd-P.vx)*0.05:spd;P.dir=1;moving=true;}
  else{P.vx*=ice?0.985:FRIC;if(Math.abs(P.vx)<0.08)P.vx=0;}

  if(P.drop>0) P.drop--;
  // LEVEL.grace: frames after running off an edge (never after a jump or a drop) in which a jump still counts. Unset, none
  // Swimming: afloat and going somewhere, he leans into it and kicks; let go, and he comes upright again and treads water. P.swim: how far into it he is (0 to 1).
  // GAME.swim is how fast, as a share of his walk (0.5 unless it says: as slow as wading)
  P.swim=Math.max(0,Math.min(1,(P.swim||0)+(P.afloat&&moving?0.09:-0.07)));
  P.afloat=inWater&&!P.grnd&&!!GAME.floats&&P.y+P.h>LEVEL.water+GAME.floats-4;
  P.off=P.grnd?0:(P.off||0)+1; const offEdge=!P.grnd&&P.off<=(LEVEL.grace||0)&&P.vy>=0&&!P.jumped&&P.drop<=0; if(P.grnd) P.jumped=false;
  if(touchCrouch&&!P.slide&&(K['Space']||K['ArrowUp']||K['KeyW'])){ setTouchCrouch(false); K['Space']=K['ArrowUp']=K['KeyW']=false; }   // Jump stands him up (and doesn't also jump)
  const down=(K['ArrowDown']||K['KeyS']||touchCrouch)&&!(B.downTaken&&B.downTaken());
  if(P.slide){ const S=LEVEL.slide, up=K['Space']||K['ArrowUp']||K['KeyW'];                 // (a tap on a phone's Down is over once he's had his slide)
    if(!P.grnd&&LEVEL.skim&&S&&P.push<=0){ P.skimV=P.slideV; P.slide=0; P.skim=1; P.skimUp=false; }       // (off an edge, he stays down: there may be water)
    else if(!P.grnd||!S||P.push>0||Math.abs(P.slideV)<S.stop) P.slide=0;
    else if(canStand()&&(up&&P.slide>4||P.slide>S.min&&(!down||touchCrouch&&P.slide>S.min*2))){ P.slide=0; setCrouch(false); if(touchCrouch) setTouchCrouch(false); } }
  else if(P.skim){ const up=K['Space']||K['ArrowUp']||K['KeyW'];
    if(up&&!P.skimUp&&P.skim>1&&overWater()&&P.y+P.h>LEVEL.water-16){ skimBounce(B,LEVEL.skim.leap); P.skimUp=true; SND.sfx('jump'); } }
  else if(down&&P.grnd&&!P.crouch&&LEVEL.slide&&P.push<=0&&Math.abs(P.vx)>=LEVEL.slide.from){ setCrouch(true); slideStart(P.vx); }
  else if(down&&P.grnd&&P.on==='g'&&!LEVEL.noCrouch) setCrouch(true);
  else if(P.crouch&&(!down||!P.grnd)&&canStand()) setCrouch(false);
  if(!P.grnd&&P.crouch&&!P.skim&&canStand()) setCrouch(false);
  if(touchCrouch&&!P.grnd) setTouchCrouch(false);                 // off the ground (dropped through, fell): the tap's done
  if(P.crouch||P.skim) ;
  else if(down&&P.grnd&&P.on==='p'){
    P.drop=10; P.grnd=false; P.y+=1; SND.sfx('drop');
  } else if((K['Space']||K['ArrowUp']||K['KeyW'])&&(P.grnd||offEdge||P.afloat&&P.vy>-1)){
    P.vy=inWater?-6.5:JUMP; P.grnd=false; P.jumped=true; SND.sfx('jump');
  }
  abilities('onInput',down);
  if(abilityFirst('onGravity',inWater)) ;
  else if(inWater&&GAME.floats&&P.vy>-3&&P.y+P.h>LEVEL.water+GAME.floats-4){ const d=LEVEL.water+GAME.floats+Math.sin(frame*0.05)*0.8-P.y-P.h; P.vy=(Math.min(P.vy,2.4)+d*0.05)*0.86; }   // held up, with a little bob
  else if(inWater) P.vy=Math.min(P.vy+(P.vy<0?G*0.6:G),1.6);   // water drags you down slowly
  else P.vy=Math.min(P.vy+(P.skim&&LEVEL.skim?LEVEL.skim.grav:G),MAXFALL);

  const wasGrnd=P.grnd, fallSpeed=P.vy;
  P.pb=P.y+P.h;
  if(B.beforeStep) B.beforeStep();
  const wind=B.wind?B.wind():0; P.vx+=wind;
  const r=step(P);
  if((moving||P.slide)&&r.vx===0){ P.runT=0; P.slide=0; }                             // ran into a wall
  P.x=r.x;P.y=r.y;P.vx=r.vx;P.vy=r.vy;P.grnd=r.grnd;P.on=r.on;
  if(wind&&P.vx!==0) P.vx-=wind;
  if(LEVEL.skim||P.skim) skimStep(B,down,r.vx);
  if(LEVEL.wrapX){ const ox=P.x; P.x=((P.x%WW)+WW)%WW; if(P.x>=WW) P.x=0; if(P.x!==ox){ const d=P.x-ox; parts.forEach(p=>p.x+=d); } }   // a level whose left and right edges join
  else P.x=Math.max(0,Math.min(WW-P.w,P.x));
  if(!wasGrnd&&P.grnd&&fallSpeed>2) SND.sfx('land');
  if(P.grnd){
    abilities('onLand');
    P.apexY=P.y;
  } else {
    P.apexY=Math.min(P.apexY,P.y);
    if(inWater) P.apexY=P.y;
    abilities('onAir',inWater);
  }
  abilities('onTick');
  if(P.y>WH+40){ TL('reset','pit'); Object.assign(P,{x:SPAWN.x,y:SPAWN.y,vx:0,vy:0,inv:90}); }

  if(P.grnd&&moving){
    if(++P.at>=(inWater?6:Math.max(1,Math.round(3/paceNow())))){P.at=0;   // legs keep time with his speed
     P.anim=(P.anim+1)%8; if(P.anim===0||P.anim===4) SND.sfx('step',0,0,LEVEL.stepVol===undefined?1:LEVEL.stepVol,LEVEL.stepWet||0);}   // (a level can soften them, or give them its room's reverb)
    if(runAmount()>0.9&&pace().run>=0.3&&!inWater&&(frame&7)===0) burst(P.x+5-P.dir*4,P.y+P.h-1,LEVEL.dust||'#a8a098',1);   // kicking up dust
  } else if(P.afloat){ if(++P.at>=(P.swim>0.3?4:13)){ P.at=0; P.anim=(P.anim+1)%8; } }     // kicking, or treading water
  else if(P.grnd){P.anim=0;P.at=0;}
  if(P.inv>0)P.inv--;
}

function drawPlayer(){
  if(P.inv>0&&(P.inv>>2)&1) return;
  const F=playerFrame(), L=LEVEL.lit?LEVEL.lit():null;   // (lit by the time of day: engine/lighting.js)
  if(L) castShadow(P.x+P.w/2,P.y+P.h,P.crouch?18:11,L); ctx.drawImage(litSprite(F.img,L), F.x, F.y);
}
// the frame he's drawn with and where (a level can seat something on him by it: the Deep Run's Jelly on his helmet)
function playerFrame(){
  let f=abilityFirst('pose')||(LEVEL.pose&&LEVEL.pose());   // (or the level's own: a moment he's part of)
  if(f) ;
  else if(P.slide||P.skim) f='slide';
  else if(P.crouch) f=P.vx!==0?'crawl'+((P.anim>>1)&3):canStand()?'crouch0':'crawl'+P.crawlF;   // hands and knees to move,
                                                                                      // and to stop where he can't rise
  else if(P.afloat&&P.vy>-3) f=P.swim>0.7?'swim'+(P.anim&3):P.swim>0.25?'swimUp':'tread'+(P.anim&3);
  else if(!P.grnd) f=P.vy<0?'jump':'fall';
  else if(P.vx!==0) f='run'+P.anim;
  else f='idle';
  if(P.crouch&&P.vx!==0) P.crawlF=(P.anim>>1)&3;
  const set=GAME.heroSprites?GAME.heroSprites():HERO;   // a game can dress him (see buildHeroSprites)
  return {img:set[f+(P.dir>0?'R':'L')], x:Math.round(P.x)-(P.dir>0?7:8), y:Math.round(P.y+P.h-STAND_H)-8};   // feet stay put when he crouches
}
