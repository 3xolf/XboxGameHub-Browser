/* Intro inspired by the supplied reference clip: green code rain, perspective tunnel, glowing title. */
(() => {
 const layer=document.getElementById('arcadeIntro'),canvas=document.getElementById('introCanvas');if(!layer||!canvas)return;
 const ctx=canvas.getContext('2d');let w=0,h=0,drops=[],start=performance.now(),done=false,raf=0;
 const glyphs='01アイウエオカキクケコサシスセソタチツテト';
 function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);const cols=Math.ceil(w/22);drops=Array.from({length:cols},(_,i)=>({x:i*22,y:Math.random()*h,z:.25+Math.random()*.75,s:8+Math.random()*16}))}
 function draw(now){if(done)return;const elapsed=(now-start)/1000;ctx.fillStyle='rgba(0,4,2,.24)';ctx.fillRect(0,0,w,h);
  for(const d of drops){const alpha=.25+d.z*.7;ctx.fillStyle=`rgba(${Math.round(70+80*d.z)},255,${Math.round(65+50*d.z)},${alpha})`;ctx.font=`${Math.round(d.s)}px monospace`;ctx.fillText(glyphs[Math.floor(Math.random()*glyphs.length)],d.x,d.y);d.y+=(2+d.z*5);if(d.y>h+20){d.y=-20;d.z=.25+Math.random()*.75}}
  const cx=w/2,cy=h/2,progress=(elapsed%4)/4;ctx.save();ctx.translate(cx,cy);ctx.strokeStyle='rgba(70,255,95,.20)';ctx.lineWidth=1;
  for(let i=0;i<22;i++){const z=((i/22+progress)%1),scale=.08+z*z*1.7;ctx.strokeRect(-w*.5*scale,-h*.5*scale,w*scale,h*scale)}
  for(let i=0;i<24;i++){const a=i*Math.PI/12;ctx.beginPath();ctx.moveTo(Math.cos(a)*10,Math.sin(a)*10);ctx.lineTo(Math.cos(a)*Math.max(w,h),Math.sin(a)*Math.max(w,h));ctx.stroke()}
  ctx.restore();
  const title=document.getElementById('introTitle');if(title){const reveal=Math.min(1,Math.max(0,(elapsed-1.4)/1.6));title.style.opacity=reveal;title.style.transform=`translateY(${(1-reveal)*26}px) scale(${.88+reveal*.12})`;title.style.filter=`drop-shadow(0 0 ${10+Math.sin(now/220)*7}px #56ff6b)`}
  if(elapsed>7.8){finish();return}raf=requestAnimationFrame(draw)
 }
 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);layer.classList.add('intro-out');setTimeout(()=>{layer.remove();document.body.classList.remove('intro-active')},650);try{window.XboxArcadeMusic?.start();const b=document.getElementById('musicToggle');if(b){b.textContent='♫ MUSIC ON';b.classList.add('music-on')}}catch{}}
 layer.querySelector('[data-skip]')?.addEventListener('click',finish);window.addEventListener('keydown',e=>{if(['Enter','Space','KeyA'].includes(e.code)){e.preventDefault();finish()}});
 let lastButtons=[];function gamepad(){if(done)return;const p=Array.from(navigator.getGamepads?.()||[]).find(x=>x&&x.connected);if(p){const down=!!p.buttons[0]?.pressed;if(down&&!lastButtons[0])finish();lastButtons[0]=down}requestAnimationFrame(gamepad)}
 resize();window.addEventListener('resize',resize);document.body.classList.add('intro-active');raf=requestAnimationFrame(draw);requestAnimationFrame(gamepad);
})();
