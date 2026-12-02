/* Café background music, composed live in the browser (Web Audio, no audio files).
   Soft jazzy electric-piano chords, a warm bass, a gentle arpeggio and a little vinyl crackle.
   Starts only when the visitor presses the 🎵 button (browsers block sound before a click),
   and dips automatically while the talking character speaks. */
window.CafeMusic = (() => {
  let ctx, master, bus, verbSend, crackle, timer, playing = false, ducked = false;
  const VOLUME = 0.16, DUCKED = 0.035;
  const BPM = 72, BEAT = 60 / BPM, BAR = BEAT * 4;
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  // Fmaj9 – Em7 – Dm9 – Cmaj7 (warm, slow, café-like)
  const PROG = [
    { bass: 41, chord: [57, 60, 64, 67] },
    { bass: 40, chord: [55, 59, 62, 67] },
    { bass: 38, chord: [57, 60, 64, 65] },
    { bass: 36, chord: [55, 59, 64, 67] },
  ];
  let step = 0, nextTime = 0;

  function impulse(seconds = 2.4) {
    const len = ctx.sampleRate * seconds, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return buf;
  }

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 2400; tone.Q.value = 0.3;
    tone.connect(master);
    bus = ctx.createGain(); bus.gain.value = 0.9; bus.connect(tone);
    const verb = ctx.createConvolver(); verb.buffer = impulse();
    verbSend = ctx.createGain(); verbSend.gain.value = 0.35; verbSend.connect(verb); verb.connect(tone);
    crackle = makeCrackle(); crackle.connect(master);
  }

  // a soft electric-piano voice: sine + quiet octave, quick attack, long gentle decay
  function keys(freq, t, dur, vel = 0.08) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.015);
    g.gain.exponentialRampToValueAtTime(vel * 0.35, t + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    [[1, 1], [2, 0.18], [3.01, 0.05]].forEach(([mul, amp]) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq * mul;
      o.detune.value = (Math.random() - 0.5) * 6;
      const og = ctx.createGain(); og.gain.value = amp;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.05);
    });
    g.connect(bus); g.connect(verbSend);
  }

  function bass(freq, t, dur) {
    const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
  }

  function brush(t, vel = 0.025) { // a soft "shh" on beats 2 and 4
    const len = 0.12 * ctx.sampleRate, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 5000;
    const g = ctx.createGain(); g.gain.value = vel;
    s.connect(f); f.connect(g); g.connect(bus); s.start(t);
  }

  function makeCrackle() { // looping vinyl crackle, very quiet
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.004 + (Math.random() < 0.0007 ? (Math.random() - 0.5) * 0.35 : 0);
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 3000; f.Q.value = 0.6;
    const g = ctx.createGain(); g.gain.value = 0.5;
    s.connect(f); f.connect(g); s.start();
    return g;
  }

  function scheduleBar(t) {
    const { bass: b, chord } = PROG[step % PROG.length];
    // chord on beat 1 (slightly rolled), a softer re-voice on the "and" of 3
    chord.forEach((n, i) => keys(midi(n), t + i * 0.025, BAR * 0.95, 0.055));
    chord.slice(1).forEach((n, i) => keys(midi(n + 12), t + BEAT * 2.5 + i * 0.02, BEAT * 1.6, 0.025));
    // gentle arpeggio
    [0, 1, 2, 3, 2, 1].forEach((idx, i) => {
      if (Math.random() < 0.8) keys(midi(chord[idx] + 12), t + BEAT * 0.5 + i * BEAT * 0.5, BEAT * 1.2, 0.022);
    });
    bass(midi(b), t, BEAT * 1.8); bass(midi(b + 7), t + BEAT * 2, BEAT * 1.6);
    brush(t + BEAT); brush(t + BEAT * 3);
    step++;
  }

  function scheduler() {
    while (nextTime < ctx.currentTime + 0.6) { scheduleBar(nextTime); nextTime += BAR; }
  }

  function fadeTo(v, s = 1.2) {
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(v, now + s);
  }

  return {
    get playing() { return playing; },
    async start() {
      if (!ctx) setup();
      if (ctx.state === "suspended") await ctx.resume();
      if (playing) return;
      playing = true; nextTime = ctx.currentTime + 0.1;
      scheduler(); timer = setInterval(scheduler, 200);
      fadeTo(ducked ? DUCKED : VOLUME, 2);
    },
    stop() {
      if (!ctx || !playing) return;
      playing = false; fadeTo(0, 0.8);
      setTimeout(() => { if (!playing) clearInterval(timer); }, 900);
    },
    duck(on) {
      ducked = on;
      if (ctx && playing) fadeTo(on ? DUCKED : VOLUME, on ? 0.4 : 1.5);
    },
  };
})();
