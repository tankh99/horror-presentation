"use client";

function knock(ctx, master) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 58;
  env.gain.setValueAtTime(0, ctx.currentTime);
  env.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.02);
  env.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);
  osc.connect(env);
  env.connect(master);
  osc.start();
  osc.stop(ctx.currentTime + 1.5);
}

export function startDrone() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();

  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 180;
  filter.connect(master);

  const low = ctx.createOscillator();
  low.type = "sine";
  low.frequency.value = 41;

  const high = ctx.createOscillator();
  high.type = "triangle";
  high.frequency.value = 43.5;

  const swell = ctx.createOscillator();
  swell.frequency.value = 0.07;
  const swellDepth = ctx.createGain();
  swellDepth.gain.value = 60;
  swell.connect(swellDepth);
  swellDepth.connect(filter.frequency);

  low.connect(filter);
  high.connect(filter);

  low.start();
  high.start();
  swell.start();

  master.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 3);

  let timer = null;
  const scheduleKnock = () => {
    timer = setTimeout(() => {
      knock(ctx, master);
      scheduleKnock();
    }, 9000 + Math.random() * 14000);
  };
  scheduleKnock();

  return {
    stop() {
      clearTimeout(timer);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => {
        low.stop();
        high.stop();
        swell.stop();
        ctx.close();
      }, 1200);
    },
  };
}
