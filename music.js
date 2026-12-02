/* Calm café piano, composed live in the browser (Web Audio, no audio files).
   Solo piano only: a soft left hand playing broken jazz-café chords and a simple,
   lyrical right-hand melody, slow and relaxed, with a little room reverb.
   Browsers block sound until the visitor interacts, so it starts on the first
   click / tap / key press anywhere. It dips automatically while the character speaks. */
window.CafeMusic = (() => {
  let ctx, master, bus, verbSend, timer, playing = false, ducked = false;
  const VOLUME = 0.22, DUCKED = 0.05;
  const BPM = 66, BEAT = 60 / BPM, BAR = BEAT * 4;
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  // 8 bars in C major. lh = left-hand broken-chord notes (eighths), mel = [note, beats] (0 = rest)
  const SONG = [
    { lh: [48, 55, 64, 59, 64, 55, 64, 59], mel: [[76, 2], [74, 1], [76, 1]] },        // Cmaj7
    { lh: [45, 52, 60, 55, 60, 52, 60, 55], mel: [[72, 3], [69, 1]] },                 // Am7
    { lh: [50, 57, 65, 60, 65, 57, 65, 60], mel: [[77, 2], [76, 1], [74, 1]] },        // Dm7
    { lh: [43, 50, 59, 53, 59, 50, 59, 53], mel: [[71, 3], [67, 1]] },                 // G7
    { lh: [40, 47, 55, 50, 55, 47, 55, 50], mel: [[79, 2], [77, 1], [76, 1]] },        // Em7
    { lh: [45, 52, 61, 55, 61, 52, 61, 55], mel: [[73, 2], [76, 2]] },                 // A7
    { lh: [50, 57, 65, 60, 43, 50, 59, 53], mel: [[74, 2], [77, 1], [71, 1]] },        // Dm7 | G7
    { lh: [48, 55, 64, 59, 67, 64, 59, 55], mel: [[72, 4]] },                          // Cmaj7
  ];
  let bar = 0, round = 0, nextTime = 0;

  function impulse(seconds = 2.2) {
    const len = ctx.sampleRate * seconds, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.5);
    }
    return buf;
  }

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 3; comp.connect(master);
    const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 3800; tone.Q.value = 0.1;
    tone.connect(comp);
    bus = ctx.createGain(); bus.gain.value = 1; bus.connect(tone);
    const verb = ctx.createConvolver(); verb.buffer = impulse();
    verbSend = ctx.createGain(); verbSend.gain.value = 0.28; verbSend.connect(verb); verb.connect(tone);
  }

  // a warm piano voice: harmonic partials that fade faster the higher they are,
  // slightly stretched tuning (like real strings) and a tiny soft hammer at the start
  function piano(note, t, dur, vel = 0.05) {
    const f0 = midi(note);
    const ring = Math.min(5, dur + 1.6 - (note - 48) * 0.012); // lower notes ring longer
    const out = ctx.createGain(); out.gain.value = vel;
    [[1, 1], [2, 0.42], [3, 0.18], [4, 0.09], [5, 0.04], [6, 0.02]].forEach(([n, amp]) => {
      const o = ctx.createOscillator(); o.type = "sine";
      o.frequency.value = f0 * n * (1 + 0.00035 * n * n);
      const g = ctx.createGain();
      const decay = ring / Math.pow(n, 0.7);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.006);
      g.gain.exponentialRampToValueAtTime(amp * 0.25, t + Math.min(0.6, decay * 0.3));
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + decay + 0.05);
    });
    // release when the key is lifted (dampers), unless it's a long note
    out.gain.setValueAtTime(vel, t + dur);
    out.gain.linearRampToValueAtTime(vel * 0.15, t + dur + 0.35);
    // hammer
    const len = 0.012 * ctx.sampleRate, hb = ctx.createBuffer(1, len, ctx.sampleRate), hd = hb.getChannelData(0);
    for (let i = 0; i < len; i++) hd[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const h = ctx.createBufferSource(); h.buffer = hb;
    const hf = ctx.createBiquadFilter(); hf.type = "bandpass"; hf.frequency.value = Math.min(4000, f0 * 4); hf.Q.value = 1;
    const hg = ctx.createGain(); hg.gain.value = vel * 0.25;
    h.connect(hf); hf.connect(hg); hg.connect(bus); h.start(t);
    out.connect(bus); out.connect(verbSend);
  }

  // small human touches: slightly uneven timing and loudness
  const human = () => (Math.random() - 0.5) * 0.018;
  const soft = (v) => v * (0.85 + Math.random() * 0.3);

  function scheduleBar(t) {
    const b = SONG[bar % SONG.length];
    const eighth = BEAT / 2;
    // left hand: gentle broken chords, the first note of each half a touch stronger
    b.lh.forEach((n, i) => piano(n, t + i * eighth + human(), eighth * 2.2, soft(i % 4 === 0 ? 0.04 : 0.026)));
    // right hand: the melody; on alternate rounds it breathes more (some notes left out) and sits higher
    let beat = 0;
    b.mel.forEach(([n, len], i) => {
      const skip = round % 2 === 1 && i === b.mel.length - 1 && b.mel.length > 2;
      if (n && !skip) piano(n + (round % 4 === 2 ? 12 : 0), t + beat * BEAT + human(), len * BEAT * 0.95, soft(0.05));
      beat += len;
    });
    bar++;
    if (bar % SONG.length === 0) round++;
  }

  function scheduler() {
    while (nextTime < ctx.currentTime + 0.8) { scheduleBar(nextTime); nextTime += BAR; }
  }

  function fadeTo(v, s = 1.2) {
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(v, now + s);
  }

  return {
    get playing() { return playing; },
    // try to play right away on page load; returns true if the browser allowed it
    tryAutoStart() {
      try {
        if (!ctx) setup();
        if (ctx.state === "running") { this.start(); return true; }
      } catch (_) {}
      return false;
    },
    async start() {
      if (!ctx) setup();
      if (ctx.state === "suspended") await ctx.resume();
      if (playing) return;
      playing = true; bar = 0; round = 0; nextTime = ctx.currentTime + 0.15;
      scheduler(); timer = setInterval(scheduler, 250);
      fadeTo(ducked ? DUCKED : VOLUME, 3);
    },
    stop() {
      if (!ctx || !playing) return;
      playing = false; fadeTo(0, 1);
      setTimeout(() => { if (!playing) clearInterval(timer); }, 1100);
    },
    duck(on) {
      ducked = on;
      if (ctx && playing) fadeTo(on ? DUCKED : VOLUME, on ? 0.5 : 1.8);
    },
  };
})();
