// ── The on-screen controls on phones: Left and Right, Jump, Action, music ──
// Made here, not in a game's index.html, so every game on this engine has the same ones. A page needs only <div id="wrap"><canvas id="c"></canvas></div>;
// one that has its own #padL and #padR keeps them. What each does is input.js's. Loaded first: core.js measures them to fit the screen.
// Left thumb: Left and Right, and nothing else (he stops as soon as it lifts). Right thumb: Jump, and Action (Down, held), which does the rest.
(function makePads(){
  const wrap=document.getElementById('wrap'), cv=document.getElementById('c'); if(!wrap||!cv||document.getElementById('padL')) return;
  const st=document.createElement('style'); st.textContent=`
  .pad{display:none;gap:8px}
  #padL{grid-area:l} #padR{grid-area:r}
  /* the touch controls: pixel-art panels like the game's own, hard stepped corners, a bevel lit from above */
  .btn{--face:#0c1838;--hi:#3a6ab0;--lo:#040814;--ink:#8affff;
       font-family:'Press Start 2P',monospace;font-size:10px;letter-spacing:1px;color:var(--ink);background:var(--face);
       border:3px solid #02040a;border-radius:0;padding:12px 18px;display:flex;align-items:center;justify-content:center;gap:8px;
       clip-path:polygon(4px 0,calc(100% - 4px) 0,100% 4px,100% calc(100% - 4px),calc(100% - 4px) 100%,4px 100%,0 calc(100% - 4px),0 4px);
       box-shadow:inset 0 4px 0 var(--hi),inset 4px 0 0 color-mix(in srgb,var(--hi) 60%,var(--face)),inset 0 -4px 0 var(--lo),inset -4px 0 0 var(--lo);
       touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
  .btn .ic{width:21px;height:auto;image-rendering:pixelated;filter:drop-shadow(2px 2px 0 #02040a)}
  #bL,#bR{padding:26px 28px} #bL .ic,#bR .ic{width:24px}
  #bJ .ic{width:21px}
  #bJ{--face:#4a200a;--hi:#f0842a;--lo:#1a0802;--ink:#ffd8a8;flex-direction:column;gap:6px}
  #bJ span{text-shadow:2px 2px 0 #1a0802}
  /* Action: under the thumb that isn't running. Slides, skims, crawls, pokes (it's Down, held). Never gold: that's Immortal's */
  #bA{--face:#0e3a2c;--hi:#4cc08a;--lo:#04140e;--ink:#c8ffe0;flex-direction:column-reverse;gap:6px;padding:12px 8px} #bA .ic{width:21px} #bA span{text-shadow:2px 2px 0 #04140e;letter-spacing:0}
  #bM{--face:#0a1024;--hi:#2a3a66;--ink:#8a94c8;padding:6px 12px}
  #bM .ic{width:14px}
  .btn:active,.btn.down,.btn.held{--face:color-mix(in srgb,var(--face) 70%,var(--hi));
       box-shadow:inset 0 4px 0 var(--lo),inset 4px 0 0 var(--lo),inset 0 -2px 0 var(--hi),inset -2px 0 0 color-mix(in srgb,var(--hi) 60%,var(--face))}
  .btn:active .ic,.btn.down .ic,.btn.held .ic,.btn:active span,.btn.down span{transform:translateY(2px)}
  /* phone upright: game on top, controls underneath */
  @media (pointer:coarse) and (orientation:portrait){
    #wrap{grid-template-areas:"c c" "l r";grid-template-columns:auto auto;padding:0 12px}
    .pad{display:flex} #padL{justify-self:start} #padR{justify-self:end;display:grid;grid-template-areas:"j m" "s m"} #bJ{grid-area:j} #bA{grid-area:s} #bM{grid-area:m;align-self:start}
  }
  /* phone on its side: joypad either side of the game */
  @media (pointer:coarse) and (orientation:landscape){
    #wrap{grid-template-areas:"l c r";grid-template-columns:1fr auto 1fr;gap:8px;padding:0 max(10px,env(safe-area-inset-right)) 0 max(10px,env(safe-area-inset-left))}
    .pad{display:grid;gap:7px}
    #padL{grid-template-columns:1fr 1fr;grid-template-areas:"a b";justify-self:center}
    #bL{grid-area:a} #bR{grid-area:b}
    #padR{grid-template-areas:"j" "s" "m";justify-self:center}
    #bJ{grid-area:j;padding:20px 10px} #bA{grid-area:s;padding:18px 6px} #bM{grid-area:m;padding:5px}
    .btn{padding:13px 12px} .btn .ic{width:17px} #bL,#bR{padding:42px 12px} #bL .ic,#bR .ic{width:17px} #bM .ic{width:12px} #bJ span,#bA span{font-size:9px}
  }
`; document.head.appendChild(st);
  // the icons, as pixels
  const ICON={left:['...x','..xx','.xxx','xxxx','.xxx','..xx','...x'],right:['x...','xx..','xxx.','xxxx','xxx.','xx..','x...'],
    up:['...x...','..xxx..','.xxxxx.','xxxxxxx'],down:['xxxxxxx','.xxxxx.','..xxx..','...x...'],music:['...xxx','...x.x','...x.x','...x..','.xxx..','xxxx..','.xx...']};
  const svg=k=>{ const r=ICON[k]; return `<svg class="ic" viewBox="0 0 ${r[0].length} ${r.length}" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">`+
    r.flatMap((row,y)=>[...row].map((q,x)=>q==='x'?`<rect x="${x}" y="${y}" width="1" height="1"/>`:'')).join('')+'</svg>'; };
  const pad=(id,list)=>{ const d=document.createElement('div'); d.className='pad'; d.id=id;
    d.innerHTML=list.map(([b,name,k,word])=>`<button class="btn" id="${b}" aria-label="${name}">${svg(k)}${word?`<span>${word}</span>`:''}</button>`).join(''); return d; };
  wrap.insertBefore(pad('padL',[['bL','Left','left'],['bR','Right','right']]),cv);
  cv.after(pad('padR',[['bJ','Jump','up','JUMP'],['bA','Action','down','ACTION'],['bM','Music','music']]));
})();
