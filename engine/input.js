// ── Input: keys, and the on-screen pads on phones ──
// K holds the keys down (by KeyboardEvent.code); the touch pads write into it too.
const K={};

// ── Phones: the page is a game, not a document ──
// Nothing on it can be selected or highlighted, no long-press menu, no pinch or double-tap zoom. Set here, not
// in a game's index.html, so every game on this engine has it (HOMEBOUND fixed it in its own page; the sequel's
// page lost it). A long press on a pad button that starts a selection can swallow the lift, leaving the key held.
(function lockPage(){
  let m=document.querySelector('meta[name=viewport]');
  if(!m){ m=document.createElement('meta'); m.name='viewport'; document.head.appendChild(m); }
  m.content='width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';
  const s=document.createElement('style');
  s.textContent='html,body,body *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}'+
    'html,body,canvas{touch-action:none;overscroll-behavior:none}';
  document.head.appendChild(s);
  const stop=e=>{ if(e.cancelable) e.preventDefault(); };
  for(const ev of ['gesturestart','gesturechange','gestureend','selectstart','contextmenu','dblclick']) document.addEventListener(ev,stop,{passive:false});   // (iOS pinches through touch-action: its gesture events)
  document.addEventListener('touchmove',e=>{ if(e.touches.length>1) stop(e); },{passive:false});                       // two fingers: never a zoom
})();
document.addEventListener('keydown',e=>{
  SND.start();
  // every plain key is the game's (letters and digits too), so a page it's shown in doesn't take them for typing. Browser shortcuts are left alone
  if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.code==='Space'||/^(Arrow|Key|Digit)/.test(e.code))) e.preventDefault();
  { const M=MODES[mode]; if(M){ if(M.key) M.key(e); return; } }
  if(mode==='pass'){ passKey(e); return; }
  if(mode==='select'){ selKey(e); return; }
  if(mode==='play'&&paused){ pauseKey(e); return; }
  if(mode==='title'){ if(e.repeat) return; if(GAME.titleKey&&GAME.titleKey(e)) return;   // the game's own title options first
    if(e.code==='Space'||e.code==='Enter') startGame(); else if(e.code==='KeyP') openPass(); else if(e.code==='KeyT'&&GAME.testPlay) openSelect(true); return; }
  K[e.code]=true;
  { const B=levelPlay(); if(B.key) B.key(e); }
  if(e.code==='KeyQ'){ quitToTitle(); return; }
  if(e.code==='Escape'&&!gameover&&!e.repeat){ openPause(); return; }   // (Esc alone: P is the title's password key, one key one job)
  if(e.code==='KeyR'&&canReplay()&&!(levelPlay().final&&win)) reset();            // after the very last scene, no replaying it
  if((e.code==='Space'||e.code==='Enter')&&canReplay()&&win) advance();
  if(e.code==='KeyM'&&!e.repeat) showToast(SND.toggleMusic()?'MUSIC ON':'MUSIC OFF');
});
document.addEventListener('keyup',e=>{K[e.code]=false;});
// never leave a key held down: losing focus (switching tab or window, clicking outside the game) releases everything
const releaseAll=()=>{ for(const k in K) K[k]=false; };
window.addEventListener('blur',releaseAll);
// and no finger on the screen means no pad button is held, whatever events a phone lost on the way
const PAD_CODES=['ArrowLeft','ArrowRight','Space','ArrowDown'];
for(const ev of ['touchend','touchcancel']) document.addEventListener(ev,e=>{ if(e.touches.length===0){ PAD_CODES.forEach(k=>K[k]=false); document.querySelectorAll('.btn.down').forEach(b=>b.classList.remove('down')); } },{passive:true});
document.addEventListener('visibilitychange',()=>{ if(document.hidden) releaseAll(); });
// unlock audio on every gesture type: iOS only accepts touchend/click, not pointerdown
for(const ev of ['pointerdown','touchend','click']) document.addEventListener(ev,()=>SND.start(),{passive:true});
// a game's full-screen mode can follow a finger (or the mouse) from down to up: down(e) and move(e), then tap(e) on the lift
document.addEventListener('pointerdown',()=>window.focus());               // (shown inside another page, it hears keys only once it has the focus)
document.addEventListener('pointerdown',e=>{ const M=MODES[mode]; if(M&&M.down) M.down(e); else if(mode==='select') selDown(e); });   // (the level select's list drags too)
document.addEventListener('pointermove',e=>{ const M=MODES[mode]; if(M&&M.move) M.move(e); else if(mode==='select') selMove(e); });
// a mouse wheel or a trackpad's two-finger scroll moves a list (the level select's, or a mode's own: wheel(rows));
// in rows: a pixel delta a fortieth of a row each (a wheel's notch about two and a half), a line delta a row each
document.addEventListener('wheel',e=>{ const M=MODES[mode], f=e.deltaMode===1?1:e.deltaMode===2?8:1/40, d=e.deltaY*f;
  if(M&&M.wheel){ M.wheel(d); e.preventDefault(); } else if(mode==='select'){ selWheel(d); e.preventDefault(); } },{passive:false});
// a tap anywhere starts from the title (sound or no sound); tap the screen to replay
document.addEventListener('pointerup',e=>{
  { const M=MODES[mode]; if(M){ if(M.tap) M.tap(e); return; } }
  if(mode==='pass'){ if(e.target===c) passTap(canvasXY(e)); return; }
  if(mode==='select'){ selUp(e); return; }
  if(mode==='play'&&e.target===c){ const q=canvasXY(e); if(paused) pauseTap(q); else if(!gameover&&inBox(q,PAUSE_BTN,6)) openPause(); return; }
  if(mode==='title'){ const id=e.target&&e.target.id; if(id==='bM') return; SND.start();
    if(e.target===c&&GAME.titleTap&&GAME.titleTap(canvasXY(e))) return;              // the game's own title buttons first
    if(e.target===c&&onTestBtn(e)) openSelect(true); else if(id==='bL'||id==='bR'||(e.target===c&&onPassBtn(e))) openPass(); else if(!(GAME.titleKey&&GAME.titleKey({code:'Space'}))) startGame(); }
});
c.addEventListener('click',()=>{ if(mode==='play'&&canReplay()) advance(); });
// On a phone, the Down button (#bD) is a tap, not a hold: one thumb can't hold Down and Left/Right at once. A tap crouches him
// and he stays down (crawling with Left/Right) until Down is tapped again or Jump is pressed; leaving the
// ground also ends it. The button stays lit while he's down. Keys are unchanged: hold Down.
let touchCrouch=false;
function setTouchCrouch(on){ touchCrouch=on; const b=document.getElementById('bD'); if(b) b.classList.toggle('held',on); }
function hold(el,code,real){                                                 // real: held like a key, even Down (the Action button)
  el.addEventListener('pointerdown',()=>el.classList.add('down'));
  for(const ev of ['pointerup','pointerleave','pointercancel','touchend','touchcancel']) el.addEventListener(ev,()=>el.classList.remove('down'));
  el.addEventListener('pointerdown',()=>{ if(mode==='pass'){ passKey({code,repeat:false,touch:true}); return; } if(mode==='select'){ selKey({code,repeat:false,touch:true}); return; } if(mode==='play'&&paused){ pauseKey({code,repeat:false,touch:true}); return; } if(mode==='title') return; if(code==='Space'&&canReplay()){ advance(); return; } if(code==='ArrowDown'&&canReplay()){ reset(); return; } if(code==='ArrowDown'&&!real){ setTouchCrouch(!touchCrouch); return; } K[code]=true; });
  // a touch can end in several ways on phones (lifted, slid off, cancelled by a second finger or a gesture): all of them release
  for(const ev of ['pointerup','pointerleave','pointercancel','lostpointercapture','touchend','touchcancel']) el.addEventListener(ev,()=>K[code]=false);
}
// the touch Jump button's word: JUMP, unless the level says otherwise (L.play.jumpLabel(), e.g. the Deep Run's FAST while he dives)
let jumpLabelNow='JUMP';
let watchNow=false;
function syncWatch(on){ if(on===watchNow) return; watchNow=on; for(const id of ['padL','padR']){ const d=document.getElementById(id); if(d) d.classList.toggle('watch',on); } }     // (still there to tap: Jump skips)
function syncJumpLabel(w){ w=w||'JUMP'; if(w===jumpLabelNow) return; jumpLabelNow=w; const b=document.getElementById('bJ'); if(!b) return;
  const s=b.querySelector('span'); if(s) s.textContent=w; b.setAttribute('aria-label',w[0]+w.slice(1).toLowerCase()); }
hold(document.getElementById('bL'),'ArrowLeft');
hold(document.getElementById('bR'),'ArrowRight');
// the thumb can slide from Left to Right and back without lifting: whichever side of the gap between them it's on is the one that's pressed
{ const L=document.getElementById('bL'), R=document.getElementById('bR'), on=new Map(), put=(right,v)=>{ K[right?'ArrowRight':'ArrowLeft']=v; (right?R:L).classList.toggle('down',v); };
  for(const el of [L,R]){
    el.addEventListener('pointerdown',e=>{ if(mode==='play'&&!paused) on.set(e.pointerId,el===R); });
    el.addEventListener('pointermove',e=>{ if(!on.has(e.pointerId)||mode!=='play'||paused) return; const was=on.get(e.pointerId), mid=(L.getBoundingClientRect().right+R.getBoundingClientRect().left)/2;
      const right=e.clientX>mid+(was?-6:6); if(right===was) return; on.set(e.pointerId,right); put(was,false); put(right,true); });
    for(const ev of ['pointerup','pointercancel','lostpointercapture']) el.addEventListener(ev,e=>{ if(!on.has(e.pointerId)) return; const right=on.get(e.pointerId); on.delete(e.pointerId); if(right!==(el===R)&&![...on.values()].includes(right)) put(right,false); }); } }
hold(document.getElementById('bJ'),'Space');
{ const b=document.getElementById('bD'); if(b) hold(b,'ArrowDown'); }          // (a page needn't have it, if it has Action)
// Action, for a game whose page has the button (#bA): Down, held like a key, under the other thumb. The thumb that's on Left or Right can't press
// Down as well, so anything done with Down on the move (a slide, a skim, a crawl) needs it there
{ const b=document.getElementById('bA'); if(b) hold(b,'ArrowDown',true); }
document.getElementById('bM').addEventListener('click',()=>showToast(SND.toggleMusic()?'MUSIC ON':'MUSIC OFF'));
