/* Parisian café background music, composed live in the browser (Web Audio, no audio files).
   A cheerful, calm 3/4 musette waltz: an accordion-style melody, "pompe" guitar chords,
   a light bass, and a soft brush. Browsers block sound until the visitor interacts,
   so it starts on the first click / tap / key press anywhere on the page.
   It dips automatically while the talking character speaks. */
window.CafeMusic = (() => {
  let ctx, master, bus, verbSend, timer, playing = false, ducked = false;
  const VOLUME = 0.15, DUCKED = 0.03;
  const BPM = 138, BEAT = 60 / BPM, BAR = BEAT * 3; // waltz
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  // 16-bar tune in C major. melody: [note, beats]; chord: root + triad for the guitar "pompe".
  const SONG = [
    { root: 48, chord: [60, 64, 67], mel: [[64, 1], [67, 1], [72, 1]] },          // C
    { root: 45, chord: [57, 60, 64], mel: [[71, 2], [69, 1]] },                   // Am
    { root: 50, chord: [57, 62, 65], mel: [[65, 1], [69, 1], [74, 1]] },          // Dm
    { root: 43, chord: [55, 59, 65], mel: [[72, 2], [71, 1]] },                   // G7
    { root: 48, chord: [60, 64, 67], mel: [[76, 1], [74, 1], [72, 1]] },          // C
    { root: 40, chord: [56, 59, 62], mel: [[71, 1], [68, 1], [71, 1]] },          // E7
    { root: 45, chord: [57, 60, 64], mel: [[69, 3]] },                            // Am
    { root: 45, chord: [55, 61, 64], mel: [[67, 1], [69, 1], [73, 1]] },          // A7
    { root: 50, chord: [57, 62, 65], mel: [[74, 1], [77, 1], [76, 1]] },          // Dm
    { root: 43, chord: [55, 59, 65], mel: [[74, 2], [71, 1]] },                   // G7
    { root: 48, chord: [60, 64, 67], mel: [[72, 1], [76, 1], [79, 1]] },          // C
    { root: 45, chord: [55, 61, 64], mel: [[79, 2], [76, 1]] },                   // A7
    { root: 50, chord: [57, 62, 65], mel: [[77, 1], [76, 1], [74, 1]] },          // Dm
    { root: 43, chord: [55, 59, 65], mel: [[71, 1], [72, 1], [74, 1]] },          // G7
    { root: 48, chord: [60, 64, 67], mel: [[72, 2], [67, 1]] },                   // C
    { root: 48, chord: [60, 64, 67], mel: [[72, 3]] },                            // C
  ];
  let bar = 0, nextTime = 0, round = 0;

  function impulse(seconds = 1.8) {
    const len = ctx.sampleRate * seconds, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    return buf;
  }

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 5200; tone.Q.value = 0.2;
    tone.connect(master);
    bus = ctx.createGain(); bus.gain.value = 1; bus.connect(tone);
    const verb = ctx.createConvolver(); verb.buffer = impulse();
    verbSend = ctx.createGain(); verbSend.gain.value = 0.22; verbSend.connect(verb); verb.connect(tone);
  }

  // accordion: three reeds slightly detuned (the classic Paris "musette" shimmer) + gentle bellows swell
  function accordion(freq, t, dur, vel = 0.045) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.04);
    g.gain.setValueAtTime(vel, t + Math.max(0.05, dur - 0.08));
    g.gain.linearRampToValueAtTime(0, t + dur);
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 2600; f.Q.value = 0.7;
    f.connect(g);
    [-9, 0, 9].forEach((cents) => {
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = freq; o.detune.value = cents;
      const og = ctx.createGain(); og.gain.value = 0.33;
      o.connect(og); og.connect(f); o.start(t); o.stop(t + dur + 0.05);
    });
    g.connect(bus); g.connect(verbSend);
  }

  // guitar "pompe": short, bright chord stab
  function pompe(notes, t, vel = 0.03) {
    notes.forEach((n, i) => {
      const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = midi(n);
      const g = ctx.createGain(); const tt = t + i * 0.008;
      g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(vel, tt + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.22);
      o.connect(g); g.connect(bus); g.connect(verbSend); o.start(tt); o.stop(tt + 0.3);
    });
  }

  function bass(freq, t, dur) {
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = "triangle"; o2.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.14, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function brush(t, vel = 0.018) {
    const len = 0.09 * ctx.sampleRate, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 6000;
    const g = ctx.createGain(); g.gain.value = vel;
    s.connect(f); f.connect(g); g.connect(bus); s.start(t);
  }

  function scheduleBar(t) {
    const b = SONG[bar % SONG.length];
    // waltz: bass on 1 (alternating root / fifth), guitar on 2 and 3
    const altFifth = (bar % 2 === 1);
    bass(midi(b.root + (altFifth ? 7 : 0)), t, BEAT * 0.95);
    pompe(b.chord, t + BEAT); pompe(b.chord, t + BEAT * 2, 0.024);
    brush(t + BEAT); brush(t + BEAT * 2, 0.012);
    // melody, an octave higher on every second time round for variety
    const lift = (round % 2 === 1) ? 12 : 0;
    let beat = 0;
    b.mel.forEach(([n, len]) => {
      accordion(midi(n + lift), t + beat * BEAT, len * BEAT * 0.96, lift ? 0.032 : 0.045);
      beat += len;
    });
    bar++;
    if (bar % SONG.length === 0) round++;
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
      playing = true; bar = 0; round = 0; nextTime = ctx.currentTime + 0.1;
      scheduler(); timer = setInterval(scheduler, 200);
      fadeTo(ducked ? DUCKED : VOLUME, 2.5);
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
