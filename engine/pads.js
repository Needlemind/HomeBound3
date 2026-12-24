// ── The on-screen controls on phones: Left and Right, Jump, Action, music ──
// Made here, not in a game's index.html, so every game on this engine has the same ones. A page needs only <div id="wrap"><canvas id="c"></canvas></div>;
// one that has its own #padL and #padR keeps them. What each does is input.js's. Loaded first: core.js measures them to fit the screen.
// Left thumb: Left and Right, and nothing else (it can slide from one to the other). Right thumb: Jump, and Action (Down, held), which does the rest.
// SIZE: --u is a button, a fifth of the phone's short side, 64 to 82 points (a thumb's pad is about 60; Apple's least is 44). Jump, pressed most, is bigger;
// Action sits below it and further in, on the curve a thumb swings through. Each catches a press a little outside its edge (::after).
// LOOK: dark glass, a pale ring, one plain shape each, so they read over a bright sky or the night. Never told apart by colour alone. Never gold (Immortal's).
(function makePads(){
  const wrap=document.getElementById('wrap'), cv=document.getElementById('c'); if(!wrap||!cv||document.getElementById('padL')) return;
  const st=document.createElement('style'); st.textContent=`
  .pad{display:none;--u:clamp(64px,20vmin,82px);--in:16px}
  #padL{grid-area:l} #padR{grid-area:r}
  .btn{--tint:150,200,255;position:relative;width:var(--u);height:var(--u);padding:0;border-radius:50%;flex:none;
       display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;color:#fff;
       font:800 11px/1 ui-rounded,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:.09em;
       border:2px solid rgba(var(--tint),.8);
       background:linear-gradient(rgba(var(--tint),.24),rgba(var(--tint),.07)),rgba(8,14,30,.52);
       box-shadow:0 3px 12px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.28);
       transition:transform .08s,background .08s;
       touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
  .btn::after{content:'';position:absolute;inset:-8px;border-radius:50%}
  .btn .ic{width:36%;height:auto;overflow:visible;pointer-events:none} .btn .ic,.btn span{filter:drop-shadow(0 1px 2px rgba(0,0,0,.6));pointer-events:none}
  #bJ{--tint:255,146,104;width:calc(var(--u)*1.14);height:calc(var(--u)*1.14)} #bJ .ic{width:30%}
  #bA{--tint:112,226,164;margin-right:calc(var(--u)*.44)} #bA .ic{width:27%}
  #bM{--tint:170,180,220;position:fixed;width:38px;height:38px;border-width:1px;z-index:2} #bM .ic{width:46%} #bM::after{inset:-5px}
  .btn.down,.btn.held,#bM:active{transform:scale(.94);background:rgba(var(--tint),.62)}
  @media (pointer:coarse){
    .pad{display:flex;transition:opacity .5s} #padL{gap:12px} #padR{flex-direction:column;align-items:flex-end;gap:6px}
    #bM{top:max(10px,env(safe-area-inset-top));right:var(--in)}
  }
  /* phone upright: game on top, controls underneath */
  @media (pointer:coarse) and (orientation:portrait){
    #wrap{grid-template-areas:"c c" "l r";grid-template-columns:1fr 1fr;row-gap:22px}
    #padL{justify-self:start;margin-left:var(--in)} #padR{justify-self:end;margin-right:var(--in)}
  }
  /* phone on its side: over the bottom corners of the game, which shows through them */
  @media (pointer:coarse) and (orientation:landscape){
    .pad{position:fixed;bottom:max(14px,env(safe-area-inset-bottom));z-index:1} .pad.watch{opacity:.16}
    #padL{left:max(var(--in),env(safe-area-inset-left))} #padR{right:max(var(--in),env(safe-area-inset-right))}
    #bM{right:calc(max(var(--in),env(safe-area-inset-right)) + 46px)}
  }
`; document.head.appendChild(st);
  // the shapes, with rounded corners
  const ICON={left:'<path d="M17 4 6 12l11 8z"/>',right:'<path d="M7 4l11 8-11 8z"/>',up:'<path d="M4 17 12 6l8 11z"/>',down:'<path d="M4 7l8 11 8-11z"/>',
    music:'<path d="M9 18V5l11-2v13" fill="none"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'};
  const svg=k=>`<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[k]}</svg>`;
  const pad=(id,list)=>{ const d=document.createElement('div'); d.className='pad'; d.id=id;
    d.innerHTML=list.map(([b,name,k,word])=>`<button class="btn" id="${b}" aria-label="${name}">${k==='down'?'':svg(k)}${word?`<span>${word}</span>`:''}${k==='down'?svg(k):''}</button>`).join(''); return d; };
  wrap.insertBefore(pad('padL',[['bL','Left','left'],['bR','Right','right']]),cv);
  cv.after(pad('padR',[['bJ','Jump','up','JUMP'],['bA','Action','down','ACTION'],['bM','Music','music']]));
})();
