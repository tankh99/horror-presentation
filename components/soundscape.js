"use client";

function ramp(param, value, seconds, ctx) {
  const t = ctx.currentTime;
  param.cancelScheduledValues(t);
  param.setValueAtTime(param.value, t);
  param.linearRampToValueAtTime(value, t + seconds);
}

function snap(param, value, ctx) {
  const t = ctx.currentTime;
  param.cancelScheduledValues(t);
  param.setValueAtTime(value, t);
}

export function createSoundscape() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();

  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(ctx.destination);

  const livelyBus = ctx.createGain();
  livelyBus.gain.value = 0;
  livelyBus.connect(master);

  const warmFilter = ctx.createBiquadFilter();
  warmFilter.type = "lowpass";
  warmFilter.frequency.value = 900;
  warmFilter.connect(livelyBus);

  [196, 247, 294].forEach((freq) => {
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.value = 0.12;
    osc.connect(gain);
    gain.connect(warmFilter);
    osc.start();
  });

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;
  const roomTone = ctx.createBiquadFilter();
  roomTone.type = "bandpass";
  roomTone.frequency.value = 600;
  roomTone.Q.value = 0.6;
  noise.connect(roomTone);
  roomTone.connect(livelyBus);
  noise.start();

  const darkBus = ctx.createGain();
  darkBus.gain.value = 0;
  darkBus.connect(master);

  const darkFilter = ctx.createBiquadFilter();
  darkFilter.type = "lowpass";
  darkFilter.frequency.value = 180;
  darkFilter.connect(darkBus);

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
  swellDepth.connect(darkFilter.frequency);
  low.connect(darkFilter);
  high.connect(darkFilter);
  low.start();
  high.start();
  swell.start();

  let mode = "silence";
  let timer = null;

  const knock = () => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 58;
    env.gain.setValueAtTime(0, ctx.currentTime);
    env.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);
    osc.connect(env);
    env.connect(darkBus);
    osc.start();
    osc.stop(ctx.currentTime + 1.5);
  };

  const scheduleKnock = () => {
    timer = setTimeout(() => {
      if (mode === "dark") knock();
      scheduleKnock();
    }, 9000 + Math.random() * 14000);
  };
  scheduleKnock();

  return {
    setMode(next) {
      mode = next;
      if (next === "lively") {
        ramp(livelyBus.gain, 0.3, 1.5, ctx);
        ramp(darkBus.gain, 0, 0.3, ctx);
      } else if (next === "dark") {
        snap(livelyBus.gain, 0, ctx);
        ramp(darkBus.gain, 0.08, 2.5, ctx);
      } else if (next === "silence") {
        snap(livelyBus.gain, 0, ctx);
        snap(darkBus.gain, 0, ctx);
      }
    },
    stop() {
      clearTimeout(timer);
      snap(master.gain, 0, ctx);
      setTimeout(() => ctx.close(), 100);
    },
  };
}
