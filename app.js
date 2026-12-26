(() => {
 'use strict';
 const games=[
  {id:'fnaf',name:'HD FNAF Collection',genre:'Horror · Survival',description:'Eight HTML5 entries: FNAF 1–4, World, Sister Location, Pizzeria Simulator and UCN.',art:'fnaf',url:'https://genizy.github.io/fnaf/1/',help:'The collection uses separate Clickteam HTML5 builds. B = Lights, X = Doors and Y = Cameras are the requested target layout, but this remote build does not expose a verified parent-page input bridge. The game’s own keyboard/mouse controls remain available.'},
  {id:'baldi',name:"Baldi's Basics Online",genre:'Horror · School',description:'The exact online version by The_Real_MDE. Unity WebGL build.',art:'baldi',url:'https://the-real-mde.itch.io/baldis-basics-online?embed=1',help:'Requested target layout: D-pad Left/Right cycles inventory and X uses the selected item. This is a compiled Unity web build; without the Unity project or a supported gamepad input path, the launcher cannot force these inputs into the game. Keyboard/mouse remain available.'},
  {id:'eggy',name:'Eggy Car',genre:'Driving · Physics',description:'Beedo Games’ egg-balancing physics driving game.',art:'eggy',url:'https://eggycarofficial.com/',help:'Requested target layout: RT accelerates and LT brakes. The official web version documents keyboard controls; a controller mapping is not confirmed and cannot be injected cross-origin. Keyboard arrows remain available.'},
  {id:'shellshockers',name:'Shell Shockers',genre:'3D Multiplayer · FPS',description:'The original egg-based multiplayer FPS from Blue Wizard Digital.',art:'shell',url:'https://shellshock.io/',help:'Shell Shockers has published gamepad support. Use its in-game controller settings/help for the live layout; exact button assignments can vary. Keyboard/mouse also remain supported.'}
 ];
 const fnafVersions=[['FNAF 1','1'],['FNAF 2','2'],['FNAF 3','3'],['FNAF 4','4'],['FNAF World','w'],['Sister Location','sl'],['Pizzeria Simulator','ps'],['Ultimate Custom Night','ucn']].map(([label,path])=>({label,url:`https://genizy.github.io/fnaf/${path}/`}));
 const layouts={
  fnaf:[['B','Lights (requested mapping)'],['X','Doors (requested mapping)'],['Y','Cameras (requested mapping)'],['A','Interact / confirm (suggested)']],
  baldi:[['D-pad Left','Previous inventory item (requested)'],['D-pad Right','Next inventory item (requested)'],['X','Use selected item (requested)']],
  eggy:[['RT','Accelerate (requested)'],['LT','Brake (requested)'],['→ / D','Accelerate (keyboard)'],['← / A','Brake (keyboard)']],
  shellshockers:[['Gamepad','Native support reported by game listing'],['WASD','Move'],['Mouse','Aim / shoot']]
 };
 const $=s=>document.querySelector(s);let current='fnaf',activeUrl='',returnToPlay=false;
 function show(id){['#library','#controls','#play'].forEach(s=>$(s).classList.toggle('hidden',s!==id));const el=$(id);if(el){el.classList.remove('screen-enter');void el.offsetWidth;el.classList.add('screen-enter')}}
 function art(type){const label=type==='shell'?'SHELL SHOCKERS':type==='fnaf'?'NIGHT SHIFT':type==='baldi'?'HALL PASS':'KEEP IT STEADY';const color=type==='shell'?'#f5b64a':type==='fnaf'?'#a7f36b':type==='baldi'?'#d7d58a':'#67dce7';return `<svg viewBox="0 0 420 170" aria-hidden="true"><defs><radialGradient id="orb-${type}"><stop stop-color="${color}" stop-opacity=".5"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><rect width="420" height="170" fill="#0c1520"/><circle cx="210" cy="80" r="120" fill="url(#orb-${type})"/><path d="M0 136L90 85l70 30 74-65 80 55 106-44v109H0z" fill="#142638"/><path d="M0 150h420" stroke="${color}" stroke-opacity=".5"/><g fill="none" stroke="${color}" stroke-width="2" opacity=".8"><path d="M28 25h70v2H28zM322 30h68v2h-68zM45 45v65M375 50v60"/></g><text x="20" y="28" fill="${color}" font-size="10" letter-spacing="3">${label}</text><text x="210" y="105" text-anchor="middle" fill="#fff" font-size="25" font-weight="900" letter-spacing="3">${type==='shell'?'🥚 FPS':type==='fnaf'?'SECURITY':type==='baldi'?'SCHOOL':'DRIVE'}</text></svg>`}
 function render(q=''){$('#cards').innerHTML=games.filter(g=>(g.name+' '+g.genre+' '+g.description).toLowerCase().includes(q.toLowerCase())).map(g=>`<article class="card"><div class="art art-${g.art}">${art(g.art)}</div><div class="cardbody"><div class="genre">${g.genre}</div><h2>${g.name}</h2><p>${g.description}</p><div class="actions"><button class="primary" data-play="${g.id}">PLAY NOW</button><button data-controls="${g.id}">CONTROLS</button></div></div></article>`).join('')}
 function setFrame(url){activeUrl=url;$('#framePlaceholder').classList.remove('hidden');$('#framePlaceholder').innerHTML='<div><div class="eyebrow">ARCADE PLAYER</div><h3>Loading game…</h3><p>If the publisher blocks embedding, the player will remain unavailable. The Arcade will not silently redirect you.</p></div>';$('#gameFrame').src=url}
 $('#gameFrame').addEventListener('load',()=>$('#framePlaceholder').classList.add('hidden'));
 function play(id,url){current=id;window.XboxArcadeInput?.setGame(id);const g=games.find(x=>x.id===id);$('#playTitle').textContent=g.name;$('#subgames').classList.toggle('hidden',id!=='fnaf');if(id==='fnaf')$('#subgames').innerHTML=fnafVersions.map((v,i)=>`<button data-version="${i}" class="${v.url===(url||g.url)?'active':''}">${v.label}</button>`).join('');else $('#subgames').innerHTML='';$('#embedNote').textContent=g.help;setFrame(url||g.url);show('#play')}
 function controls(id,fromPlay=false){current=id;returnToPlay=fromPlay;window.XboxArcadeInput?.setGame(id);const g=games.find(x=>x.id===id);$('#controlTitle').textContent=g.name+' — Controls';$('#controlRows').innerHTML=layouts[id].map(([k,v])=>`<div class="row"><span>${v}</span><kbd>${k}</kbd></div>`).join('');$('#controlHelp').textContent=g.help;show('#controls')}
 $('#cards').addEventListener('click',e=>{const p=e.target.closest('[data-play]'),c=e.target.closest('[data-controls]');if(p)play(p.dataset.play);if(c)controls(c.dataset.controls,false)});
 $('#subgames').addEventListener('click',e=>{const b=e.target.closest('[data-version]');if(!b)return;const v=fnafVersions[+b.dataset.version];$('#subgames').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));setFrame(v.url)});
 $('#search').addEventListener('input',e=>render(e.target.value));$('#home').onclick=()=>show('#library');$('#back').onclick=()=>show(returnToPlay?'#play':'#library');$('#backFromPlay').onclick=()=>show('#library');$('#showControls').onclick=()=>controls(current,true);$('#reloadGame').onclick=()=>setFrame(activeUrl);$('#fullscreenGame').onclick=()=>{const target=$('#frameWrap');if(!document.fullscreenElement)target.requestFullscreen?.().catch(()=>{});else document.exitFullscreen?.()};
 window.XboxArcadeInput?.subscribe(e=>{if(e.pressed)$('#inputStatus').textContent=(e.source==='gamepad'?'Xbox controller':'Input')+': '+e.action+' (launcher input)'});
 window.addEventListener('gamepadconnected',e=>{$('#controllerBadge').textContent='CONTROLLER CONNECTED';$('#inputStatus').textContent='Connected: '+e.gamepad.id});window.addEventListener('gamepaddisconnected',()=>{$('#controllerBadge').textContent='CONTROLLER DISCONNECTED';$('#inputStatus').textContent='Controller disconnected'});
 render();
import('./game-integrations/adapters/registry.js').then(({ GAME_ADAPTERS }) => {
  import('./game-integrations/adapters/gamepadBridge.js').then(({ pollGamepadToFrame }) => {
    let padState = { buttons: [], axes: {} };
    const bridgeLoop = () => {
      const playEl = document.getElementById('play');
      const frameEl = document.getElementById('gameFrame');
      if (playEl && !playEl.classList.contains('hidden') && frameEl) {
        const adapter = GAME_ADAPTERS[current];
        if (adapter && adapter.mode !== 'native-gamepad') {
          padState = pollGamepadToFrame(frameEl, adapter, padState);
        }
      }
      requestAnimationFrame(bridgeLoop);
    };
    requestAnimationFrame(bridgeLoop);
  });
}).catch(() => {});
const musicButton=$('#musicToggle');musicButton?.addEventListener('click',async()=>{const on=await XboxArcadeMusic.toggle();musicButton.textContent=on?'♫ MUSIC ON':'♫ MUSIC OFF';musicButton.classList.toggle('music-on',on)});document.addEventListener('visibilitychange',()=>{if(document.hidden)XboxArcadeMusic.stop()});$('#library h1').classList.add('glow-title');
})();
