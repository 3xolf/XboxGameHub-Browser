/* Original synthesized ambient arcade loop. Starts only after a user gesture. */
(() => {
  let ctx=null, master=null, timer=null, enabled=false, step=0;
  const notes=[130.81,164.81,196,246.94,196,164.81,146.83,174.61,220,261.63,220,174.61];
  function note(freq,when,duration,gain=.035,type="triangle"){
    const osc=ctx.createOscillator(),amp=ctx.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,when);
    amp.gain.setValueAtTime(.0001,when);amp.gain.exponentialRampToValueAtTime(gain,when+.035);amp.gain.exponentialRampToValueAtTime(.0001,when+duration);
    osc.connect(amp);amp.connect(master);osc.start(when);osc.stop(when+duration+.04);
  }
  function tick(){if(!enabled||!ctx)return;const t=ctx.currentTime+.03;const n=notes[step%notes.length];note(n,t,.46,.022,"sine");if(step%3===0)note(n/2,t,.72,.014,"triangle");if(step%4===2)note(n*2,t+.12,.18,.008,"sine");step++;}
  async function start(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;ctx=new AC();master=ctx.createGain();master.gain.value=.55;master.connect(ctx.destination);}await ctx.resume();if(enabled)return true;enabled=true;tick();timer=setInterval(tick,480);return true;}
  function stop(){enabled=false;if(timer){clearInterval(timer);timer=null}if(master&&ctx)master.gain.setTargetAtTime(.0001,ctx.currentTime,.08);}
  async function toggle(){if(enabled){stop();return false}const ok=await start();if(ok)master.gain.setTargetAtTime(.55,ctx.currentTime,.12);return ok;}
  window.XboxArcadeMusic={start,stop,toggle,get enabled(){return enabled}};
})();
