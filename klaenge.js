'use strict';

(() => {
  let context;
  let current;

  // Each impact excites several resonances which fade at different rates.
  const sounds = {
    tor(tone) {
      tone(0, 0, .08, .045);
      tone(0, 142, .14, .31);
      tone(0, 253, .10, .22);
      tone(0, 477, .075, .14);
      tone(0, 912, .045, .085);
      tone(.225, 0, .05, .025);
      tone(.225, 978, .062, .09);
      tone(.225, 1741, .042, .16);
      tone(.225, 2930, .025, .06);
    },
    glocke(tone) {
      function ring(time, level) {
        tone(time, 1196, .057 * level, 1.48);
        tone(time, 1201, .036 * level, 1.27);
        tone(time, 2067, .035 * level, .82);
        tone(time, 3113, .018 * level, .41);
        tone(time, 4422, .009 * level, .19);
      }
      ring(0, 1);
      ring(.29, .72);
    },
    rohr(tone) {
      // The short upward pitch bends mimic air bubbles in water.
      function drop(time, pitch, level) {
        tone(time, 0, .033 * level, .075);
        tone(time, pitch, .135 * level, .12, 3400);
        tone(time + .018, 231, .052 * level, .21);
        tone(time + .04, pitch * 1.7, .044 * level, .085, 5300);
      }
      drop(0, 466, .85);
      drop(.116, 329, .95);
      drop(.19, 636, .6);
      drop(.49, 385, 1);
      drop(.59, 545, .66);
      drop(.98, 742, .51);
    },
    keller(tone) {
      function tap(time, level) {
        tone(time, 0, .09 * level, .032);
        tone(time, 354, .115 * level, .16);
        tone(time, 831, .077 * level, .08);
        tone(time, 1820, .045 * level, .053);
        tone(time + .018, 641, .04 * level, .086);
      }
      tap(0, 1);
      tap(.234, .82);
      tap(.45, .94);
    }
  };

  function synthesize(sound) {
    const rate = context.sampleRate;
    const samples = new Float32Array(2 * rate);
    let length = 0;
    // Times in seconds, frequencies in Hz. Zero frequency adds a noisy attack.
    sound((start, frequency, volume, duration, glide = 0) => {
      const offset = Math.round(start * rate);
      const count = Math.round(duration * rate);
      length = Math.max(length, offset + count);
      for (let i = 0; i < count; i++) {
        const t = i / rate;
        const envelope = Math.min(1, t / .0015) * Math.exp(-7 * t / duration);
        const wave = frequency
          ? Math.sin(2 * Math.PI * t * (frequency + glide * t / 2))
          : Math.random() * 2 - 1;
        samples[offset + i] += volume * envelope * wave;
      }
    });
    const buffer = context.createBuffer(1, length, rate);
    buffer.copyToChannel(samples.subarray(0, length), 0);
    return buffer;
  }

  function stop() {
    if (!current) return;
    const {source, gain, finish} = current;
    current = null;
    if (context.state !== 'running') {
      source.stop();
      finish(true);
      return;
    }
    gain.gain.setTargetAtTime(0, context.currentTime, .003);
    source.stop(context.currentTime + .015);
  }

  async function play(id) {
    if (!Object.hasOwn(sounds, id) || !window.AudioContext) return false;
    try {
      stop();
      if (!context || context.state === 'closed') context = new AudioContext();
      const source = context.createBufferSource();
      source.buffer = synthesize(sounds[id]);
      const gain = context.createGain();
      source.connect(gain).connect(context.destination);
      const ready = context.resume();
      source.start(context.currentTime + .016);
      return new Promise(resolve => {
        // A browser can leave resume() pending when playback is blocked.
        const timeout = setTimeout(() => finish(false), 1000 * source.buffer.duration + 1200);
        function finish(ok) {
          clearTimeout(timeout);
          source.onended = null;
          source.disconnect();
          gain.disconnect();
          if (current?.source === source) current = null;
          if (!current && source.context.state === 'running') {
            source.context.suspend().catch(() => { /* The page may be closing. */ });
          }
          resolve(ok);
        }
        current = {source, gain, finish};
        source.onended = () => finish(true);
        ready.catch(() => finish(false));
      });
    } catch {
      return false;
    }
  }

  window.klaenge = {play, stop};
})();
