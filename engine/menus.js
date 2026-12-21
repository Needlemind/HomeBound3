// ═══ Menus and the bits of screen furniture every game needs ═══
// The guide arrow, the banner, the password screen, the level select, and the pause menu with its list of passwords.

// the yellow arrow: over the target when it's on screen, at the edge pointing the way when it isn't
function drawGuideArrow(wx,wy){
  if((frame>>4)%4===3) return;
  const sx=wx-camX, sy=wy-camY, bob=Math.abs(Math.sin(frame/8));
  if(sx>=8&&sx<=VW-8&&sy>=26&&sy<=VH-12){
    const ax=Math.round(sx), ay=Math.round(sy-bob*5);
    for(let i=0;i<5;i++){ ctx.fillStyle='#000'; ctx.fillRect(ax-i-1,ay-i-1,i*2+3,1); }
    for(let i=0;i<5;i++){ ctx.fillStyle=i<2?'#ffffff':'#ffe060'; ctx.fillRect(ax-i,ay-i,i*2+1,1); }
    ctx.fillStyle='#000'; ctx.fillRect(ax-2,ay-11,5,7); ctx.fillStyle='#ffe060'; ctx.fillRect(ax-1,ay-10,3,6); return; }
  const cx=VW/2, cy=VH/2+6, dx=sx-cx, dy=sy-cy, a=Math.atan2(dy,dx);
  const k=Math.min((VW/2-8)/Math.max(1e-3,Math.abs(dx)),(VH/2-22)/Math.max(1e-3,Math.abs(dy)));
  const ex=cx+dx*k-Math.cos(a)*bob*3, ey=cy+dy*k-Math.sin(a)*bob*3;
  const tri=(r,col)=>{ ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(ex+Math.cos(a)*r,ey+Math.sin(a)*r);
    ctx.lineTo(ex+Math.cos(a+2.4)*r,ey+Math.sin(a+2.4)*r); ctx.lineTo(ex+Math.cos(a-2.4)*r,ey+Math.sin(a-2.4)*r); ctx.closePath(); ctx.fill(); };
  tri(8,'#000'); tri(6,'#ffe060');
}
function drawBanner(a,b,pw,bf){
  const w=Math.max(textW(a),textW(b),textW(pw))+20, h=pw?36:26;
  if(bf>170&&(frame&2)) return;
  ctx.fillStyle='rgba(2,4,12,0.85)'; ctx.fillRect((VW-w)>>1,58,w,h);
  ctx.fillStyle='#ff6ae0'; ctx.fillRect((VW-w)>>1,58,w,1); ctx.fillRect((VW-w)>>1,57+h,w,1);
  pxc(a,63,'#8affff'); pxc(b,73,'#ffffff'); if(pw) pxc(pw,84,'#ffc060');
}

// ── Password screen: letter slots, ▲/▼ through the alphabet, ENTER and BACK boxes ──
const PASS_LEN=5, ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let passSlots=[0,0,0,0,0], passCur=0, passMsg='', passMsgT=0;
const PASS_BTN={x:VW-62,y:150,w:56,h:11};
const PB={bw:16,gap:6,y:76,h:20}; PB.x0=(VW-(PASS_LEN*PB.bw+(PASS_LEN-1)*PB.gap+10+44))>>1;
PB.enter={x:PB.x0+PASS_LEN*(PB.bw+PB.gap)+4,y:PB.y,w:44,h:20};
const BACK_BOX={x:(VW-44)>>1,y:150,w:44,h:13};
const inBox=(p,b,m=0)=>p.x>=b.x-m&&p.x<b.x+b.w+m&&p.y>=b.y-m&&p.y<b.y+b.h+m;
function canvasXY(e){ const r=c.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*VW, y:(e.clientY-r.top)/r.height*VH}; }
function onPassBtn(e){ return inBox(canvasXY(e),PASS_BTN,4); }
// test play (GAME.testPlay: a game's switch while it is being made): the level select with every level open
const TEST_BTN={x:(VW-56)>>1,y:150,w:56,h:11};
function onTestBtn(e){ return !!GAME.testPlay&&inBox(canvasXY(e),TEST_BTN,4); }
function openPass(){ testRun=false; mode='pass'; passSlots=[0,0,0,0,0]; passCur=0; passMsgT=0; }
const letterUp=()=>{ passSlots[passCur]=(passSlots[passCur]+1)%26; SND.sfx('step'); };     // A → B → C …
const letterDown=()=>{ passSlots[passCur]=(passSlots[passCur]+25)%26; SND.sfx('step'); };  // C → B → A …
function passKey(e){
  if(e.repeat&&!/Arrow/.test(e.code)) return;
  const k=e.code, onEnter=passCur===PASS_LEN;
  if(k==='Escape'){ mode='title'; return; }
  if(k==='ArrowLeft') passCur=(passCur+PASS_LEN)%(PASS_LEN+1);
  else if(k==='ArrowRight') passCur=(passCur+1)%(PASS_LEN+1);
  else if(e.touch&&(k==='Space'||k==='ArrowDown')){ if(onEnter) tryPass(); else if(k==='ArrowDown') letterUp(); else letterDown(); }   // (the owner's: Down on through the alphabet, A to B; Jump back, A to Z)
  else if(k==='ArrowUp'){ if(!onEnter) letterUp(); }
  else if(k==='ArrowDown'){ if(!onEnter) letterDown(); }
  else if(k==='Backspace'){ passCur=Math.max(0,Math.min(PASS_LEN,passCur)-1); passSlots[passCur]=0; }
  else if(/^Key[A-Z]$/.test(k)){ if(onEnter) passCur=PASS_LEN-1; passSlots[passCur]=k.charCodeAt(3)-65; passCur=Math.min(PASS_LEN,passCur+1); }
  else if(k==='Space'||k==='Enter') tryPass();
}
function passTap(p){
  if(inBox(p,PB.enter,3)){ passCur=PASS_LEN; tryPass(); return; }
  if(inBox(p,BACK_BOX,3)){ mode='title'; return; }
  for(let i=0;i<PASS_LEN;i++){ const x=PB.x0+i*(PB.bw+PB.gap);
    if(inBox(p,{x,y:PB.y-8,w:PB.bw,h:PB.h+16},2)){ passCur=i; if(p.y<PB.y+PB.h/2) letterDown(); else letterUp(); return; } }   // (▲ above: back, as Jump; ▼ below: on, as Down)
}
function tryPass(){
  const word=passSlots.map(i=>ABC[i]).join('');
  if(GAME.password&&GAME.password(word)) return;                                         // the game's own passwords (checkpoints)
  const n=LEVELS.findIndex(L=>L.password===word);
  if(n<0){ passMsg='WRONG PASSWORD'; passMsgT=90; SND.sfx('drop'); return; }
  SND.start(); SND.sfx('orb'); startAt(n);
}
function drawBox(b,label,sel,t,col){
  ctx.fillStyle=sel?'#1a2a50':'rgba(6,10,28,0.9)'; ctx.fillRect(b.x,b.y,b.w,b.h);
  ctx.fillStyle=sel&&((t>>4)&1)?'#ff6ae0':'#3a4a80';
  ctx.fillRect(b.x,b.y,b.w,1); ctx.fillRect(b.x,b.y+b.h-1,b.w,1); ctx.fillRect(b.x,b.y,1,b.h); ctx.fillRect(b.x+b.w-1,b.y,1,b.h);
  if(label) px(label,b.x+((b.w-textW(label))>>1),b.y+((b.h-5)>>1),col||'#c8d0ff');
}
function tri(x,y,up,col){ ctx.fillStyle=col; for(let k=0;k<3;k++) ctx.fillRect(x+2-k,up?y+k:y+2-k,1+k*2,1); }
function dimTitleBg(t){ if(GAME.menuBackdrop) GAME.menuBackdrop(t); ctx.fillStyle='rgba(2,4,14,0.7)'; ctx.fillRect(0,0,VW,VH); }   // the game's backdrop, dimmed
function drawPass(t){
  dimTitleBg(t);
  drawMenuHeading('PASSWORD',t);
  for(let i=0;i<PASS_LEN;i++){
    const x=PB.x0+i*(PB.bw+PB.gap), sel=i===passCur;
    drawBox({x,y:PB.y,w:PB.bw,h:PB.h},'',sel,t);
    pxs(ABC[passSlots[i]],x+4,PB.y+5,2,['#ffffff','#ffe0a0','#f8b050','#d87028','#9a3c18']);
    tri(x+6,PB.y-6,true,sel?'#8affff':'#3a4a80'); tri(x+6,PB.y+PB.h+3,false,sel?'#8affff':'#3a4a80');
  }
  drawBox(PB.enter,'ENTER',passCur===PASS_LEN,t,'#ffc060');
  drawBox(BACK_BOX,'BACK',false,t);
  if(passMsgT>0&&((passMsgT>>3)&1)) pxc(passMsg,108,'#ff5050');
  if(TOUCH){ pxc('DOWN: A TO B TO C    JUMP: BACK, A TO Z',120,'#8a94c8'); pxc('LEFT RIGHT  MOVE    OR TAP THE LETTERS',130,'#8a94c8'); }
  else { pxc('TYPE IT, OR UP DOWN THROUGH THE ALPHABET',120,'#8a94c8'); pxc('ENTER TO CONFIRM    ESC TO GO BACK',130,'#8a94c8'); }
}

// ── Every menu's heading: the game's copper bar under the band (GAME.menuBars(t), if it has one) and the word, big ──
const HEAD_COLS=['#ffffff','#c0fff4','#4ae0c4','#1a9aa8','#0a6478'], HEAD_WARM=['#ffffff','#ffe0a0','#f8b050','#d87028','#9a3c18'];
function drawMenuHeading(text,t,cols){
  if(GAME.menuBars) GAME.menuBars(t); else { ctx.fillStyle='#3a4a80'; ctx.fillRect(0,23,VW,1); }
  pxs(text,(VW-textW(text)*2)>>1,5,2,cols||HEAD_COLS);
}

// ── Level select: any level you've reached, including going back (or, for test play, every level) ──
// A list on a scroll, as the jukebox's (game/jukebox.js): the keys move the choice and the list follows it; on a touch
// screen a finger drags it (with a little momentum), a tap chooses a level and a second tap on it plays it, and the
// rows are taller, for a fingertip. (It was a fixed list whose rows closed up as levels were added: at thirteen they
// were 7 pixels high, and on a phone one tap started whatever level was under the finger.)
let selCur=0, selAll=false, selScroll=0, selVel=0, selDrag=null;
const selCount=()=>LEVELS.length;
const SEL_L=()=>TOUCH?{top:30,pitch:15,h:14,vis:8}:{top:32,pitch:11,h:10,vis:10};
const SEL_X=48, SEL_W=VW-96;
const SEL_ROW=i=>{ const L=SEL_L(); return {x:SEL_X,y:Math.round(L.top+(i-selScroll)*L.pitch),w:SEL_W,h:L.h}; };
const SEL_BACK=()=>TOUCH?{x:6,y:4,w:44,h:14}:{x:(VW-44)>>1,y:160,w:44,h:11};
const selMax=()=>selAll?LEVELS.length-1:bestLevel();
const selScrollMax=()=>Math.max(0,selCount()-SEL_L().vis);
const selClamp=v=>Math.max(0,Math.min(selScrollMax(),v));
function selFollow(){ const L=SEL_L();                   // the choice in view, a row in from the edge where there is more
  if(selCur<selScroll+1) selScroll=selClamp(selCur-1);
  else if(selCur>selScroll+L.vis-2) selScroll=selClamp(selCur-L.vis+2);
  selVel=0; }
const selRowAt=p=>{ const L=SEL_L();                     // the row under a point, or -1
  if(p.x<SEL_X-4||p.x>SEL_X+SEL_W+4||p.y<L.top||p.y>=L.top+L.vis*L.pitch) return -1;
  const i=Math.floor((p.y-L.top)/L.pitch+selScroll); return i<selCount()?i:-1; };
// test play only: a level can offer where to start from (LEVEL.testStarts: the names of its checkpoints; the Wreck's),
// chosen with Left/Right on its row (or tapping the row's right end); testStart is read and cleared by the level
let selStart=0, testStart=null;
const selStarts=i=>selAll&&LEVELS[i]&&LEVELS[i].L&&LEVELS[i].L.testStarts||null;
function selGo(i){ const S=selStarts(i); testStart=S?selStart:null; startAt(i); }
function openSelect(all){ mode='select'; selAll=!!all; testRun=selAll; selCur=bestLevel(); selStart=0; selScroll=0; selDrag=null; selFollow(); }
function selUpdate(){ if(!selDrag&&selVel){ selScroll=selClamp(selScroll+selVel); selVel*=0.9; if(Math.abs(selVel)<0.01) selVel=0; } }
function selKey(e){
  if(e.repeat&&!/Arrow/.test(e.code)) return;
  const k=e.code, best=selMax(), S=selStarts(selCur);
  if(k==='Escape'){ mode='title'; return; }
  if(k==='ArrowUp'||k==='KeyW'||(e.touch&&k==='Space')) { selCur=Math.max(0,selCur-1); selStart=0; selFollow(); SND.sfx('step'); }
  else if(k==='ArrowDown'||k==='KeyS'){ selCur=Math.min(best,selCur+1); selStart=0; selFollow(); SND.sfx('step'); }
  else if(S&&(k==='ArrowRight'||k==='KeyD')){ selStart=(selStart+1)%S.length; SND.sfx('step'); }
  else if(S&&(k==='ArrowLeft'||k==='KeyA')){ selStart=(selStart+S.length-1)%S.length; SND.sfx('step'); }
  else if(k==='ArrowRight'||(!e.touch&&(k==='Space'||k==='Enter'))) selGo(selCur);
}
// a finger on the list: a tap, or the start of a drag (engine/input.js routes down, move and up here)
function selDown(e){ if(e.target!==c) return; const p=canvasXY(e); if(selRowAt(p)>=0) selDrag={y0:p.y,s0:selScroll,moved:false,v:0}; }
function selMove(e){ const D=selDrag; if(!D) return; const p=canvasXY(e), L=SEL_L();
  if(Math.abs(p.y-D.y0)>3) D.moved=true;
  if(D.moved){ const s=selClamp(D.s0-(p.y-D.y0)/L.pitch); D.v=s-selScroll; selScroll=s; } }
function selWheel(d){ selVel=0; selScroll=selClamp(selScroll+d); }   // (a mouse wheel or trackpad, from input.js)
function selUp(e){ const D=selDrag; selDrag=null;
  if(D&&D.moved){ selVel=Math.max(-0.6,Math.min(0.6,D.v)); return; }       // the end of a drag: let it run on a little
  if(e.target===c) selTap(canvasXY(e)); }
function selTap(p){
  if(inBox(p,SEL_BACK(),3)){ mode='title'; return; }
  const i=selRowAt(p); if(i<0||i>selMax()) return;
  const S=selStarts(i), b=SEL_ROW(i);
  if(i!==selCur){ selCur=i; selStart=0; SND.sfx('step'); return; }                                   // first tap: choose it
  if(S&&p.x>b.x+b.w-40){ selStart=(selStart+1)%S.length; SND.sfx('step'); return; }                  // (its right end: the next start)
  selGo(i);                                                                                         // again: play it
}
function drawSelect(t){
  dimTitleBg(t);
  drawMenuHeading(selAll?'TEST PLAY':'SELECT LEVEL',t,selAll?HEAD_WARM:HEAD_COLS);
  const best=selMax(), L=SEL_L(), n=selCount(), listH=L.vis*L.pitch;
  ctx.save(); ctx.beginPath(); ctx.rect(0,L.top,VW,listH); ctx.clip();        // the rows scroll under the list's edges
  LEVELS.forEach((E,i)=>{ if(i>=n) return; const b=SEL_ROW(i); if(b.y<=L.top-L.pitch||b.y>=L.top+listH) return;
    const open=i<=best, sel=open&&i===selCur, ty=b.y+((b.h-5)>>1);
    if(sel){ ctx.fillStyle='rgba(26,42,80,0.9)'; ctx.fillRect(b.x,b.y,b.w,b.h);
      ctx.fillStyle=(t>>4)&1?'#ff6ae0':'#3a4a80'; ctx.fillRect(b.x,b.y+b.h-1,b.w,1); }
    else if(TOUCH&&open){ ctx.fillStyle='rgba(16,24,52,0.55)'; ctx.fillRect(b.x,b.y,b.w,b.h); }   // a phone's rows read as things to tap
    px(`LEVEL ${E.num}`,b.x+4,ty,open?'#ffc060':'#3a4268');
    const S=sel&&selStarts(i);
    if(S){ const x=b.x+56; px(S[selStart],x+3,ty,'#ffc060');                // (test play: where to start, between two arrows)
      ctx.fillStyle='#ffc060'; for(let k=0;k<3;k++){ ctx.fillRect(x-5+k,ty+2-k,1,1+k*2); ctx.fillRect(b.x+b.w-6-k,ty+2-k,1,1+k*2); } }
    else px(open?E.name:'LOCKED',b.x+52,ty,open?(sel?'#8affe8':'#ffffff'):'#3a4268');
  });
  ctx.restore();
  if(n>L.vis){                                                                // where the list is: a bar at its right
    const bx=SEL_X+SEL_W+6, th=Math.max(8,Math.round(listH*L.vis/n)), ty=L.top+Math.round((listH-th)*selScroll/selScrollMax());
    ctx.fillStyle='#1a2448'; ctx.fillRect(bx,L.top,2,listH);
    ctx.fillStyle=selDrag&&selDrag.moved?'#ffc060':'#8a94c8'; ctx.fillRect(bx,ty,2,th); }
  const below=L.top+listH+5;
  if(selStarts(selCur)) pxc(TOUCH?'TAP ITS RIGHT END: WHERE TO START':'LEFT RIGHT: WHERE TO START',below,'#ffc060');
  else { const locked=(GAME.plannedLevels||LEVELS.length)-LEVELS.length; if(locked>0) pxc(`${locked} MORE LEVELS TO COME`,below,'#3a4268'); }
  drawBox(SEL_BACK(),'BACK',false,t);
  pxc(TOUCH?'SWIPE TO SCROLL   TAP A LEVEL, AGAIN TO PLAY':'UP DOWN TO CHOOSE   ENTER TO PLAY   ESC BACK',186,'#8a94c8');
}

// ── Pause menu: the II button on screen, or Esc on a keyboard ──
let paused=false, pauseCur=0;
const PAUSE_BTN={x:VW-13,y:0,w:13,h:10};
const PAUSE_OPTS=['RESUME','RESTART LEVEL','PASSWORDS','QUIT TO TITLE'];
let pausePw=false;                                   // the list of passwords he's earned, for those of us who forget
const PAUSE_ROW=i=>({x:(VW-120)>>1,y:52+i*18,w:120,h:14});
function quitToTitle(){ paused=false; mode='title'; titleT=0; SND.setSong(GAME.titleSong); }
function openPause(){ paused=true; pausePw=false; pauseCur=0; for(const k in K) K[k]=false; }
function choosePause(i){
  if(i===0) paused=false;
  else if(i===1){ paused=false; const B=levelPlay();                    // the level can restart somewhere else (a checkpoint)
    reset(); if(!(B.restart&&B.restart())) showToast(CUR.hint,160); }
  else if(i===2){ pausePw=true; SND.sfx('step'); }
  else quitToTitle();
}
function pauseKey(e){
  if(e.repeat&&!/Arrow/.test(e.code)) return;
  const k=e.code;
  if(pausePw){ pausePw=false; SND.sfx('step'); return; }               // any key: back to the menu
  if(k==='Escape'){ paused=false; return; }
  if(k==='ArrowUp'||k==='KeyW'||(e.touch&&k==='Space')){ pauseCur=(pauseCur+PAUSE_OPTS.length-1)%PAUSE_OPTS.length; SND.sfx('step'); }
  else if(k==='ArrowDown'||k==='KeyS'){ pauseCur=(pauseCur+1)%PAUSE_OPTS.length; SND.sfx('step'); }
  else if(k==='ArrowRight'||(!e.touch&&(k==='Space'||k==='Enter'))) choosePause(pauseCur);
}
function pauseTap(p){
  if(pausePw){ pausePw=false; return; }
  for(let i=0;i<PAUSE_OPTS.length;i++) if(inBox(p,PAUSE_ROW(i),2)){ choosePause(i); return; }
  if(inBox(p,PAUSE_BTN,6)) paused=false;
}
function drawPauseBtn(){
  const b=PAUSE_BTN; ctx.fillStyle=paused?'#ff6ae0':'#8a94c8';
  ctx.fillRect(b.x+4,b.y+2,2,6); ctx.fillRect(b.x+8,b.y+2,2,6);
}
function drawPause(t){
  ctx.fillStyle='rgba(2,4,14,0.78)'; ctx.fillRect(0,0,VW,VH);
  ctx.fillStyle='rgba(2,4,14,0.9)'; ctx.fillRect(0,0,VW,24);                  // (the heading's band: the HUD kept out of it)
  drawPauseBtn();                                                            // (the II: tap it to resume)
  if(pausePw){ drawPasswords(t); return; }
  drawMenuHeading('PAUSED',t);
  PAUSE_OPTS.forEach((o,i)=>drawBox(PAUSE_ROW(i),o,i===pauseCur,t,i===3?'#ffc060':'#ffffff'));
  pxc(TOUCH?'TAP AN OPTION':'UP DOWN TO CHOOSE   ENTER   ESC TO RESUME',134,'#8a94c8');
}
// every level reached so far, with its password; and any the game adds after a level (checkpoints)
function drawPasswords(t){
  drawMenuHeading('PASSWORDS',t||0);
  const rows=[], best=bestLevel();
  LEVELS.forEach((L,i)=>{ if(i>best||!L.password) return; rows.push([`LEVEL ${L.num}`,L.name,L.password]);
    if(GAME.morePasswords) GAME.morePasswords(i,rows); });
  if(!rows.length) pxc('NONE YET. FINISH LEVEL 1 TO EARN ONE',90,'#8a94c8');
  // the rows close up as they grow, so the list and its hint always fit (twelve ran off the foot of the screen)
  const x0=34, x1=VW-34, y0=36, step=Math.min(12,Math.floor((VH-y0-22)/Math.max(rows.length,3)));
  rows.forEach((r,i)=>{ const [a,n,b]=r.length===2?[r[0],null,r[1]]:r, y=y0+i*step;   // (a game's own rows (morePasswords): [label, password])
    px(a,x0,y,'#ffffff'); if(n!=null) px(n,x0+50,y,'#ffffff'); px(b,x1-textW(b),y,'#ffc060'); });
  pxc(TOUCH?'TAP TO GO BACK':'ANY KEY TO GO BACK',y0+Math.max(rows.length,3)*step+8,'#8a94c8');
}

