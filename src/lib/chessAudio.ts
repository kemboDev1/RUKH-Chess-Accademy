// Lightweight Web Audio API chess sound synthesizer — zero external MP3 dependencies
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = "triangle", volume = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playChessSound(kind: "move" | "capture" | "check" | "castle" | "gameover") {
  try {
    switch (kind) {
      case "move":
        playTone(320, 0.075, "triangle", 0.09);
        playTone(150, 0.055, "sine", 0.06, 0.01);
        break;
      case "capture":
        playTone(210, 0.11, "sawtooth", 0.06);
        playTone(460, 0.06, "triangle", 0.05, 0.015);
        break;
      case "castle":
        playTone(300, 0.07, "triangle", 0.08, 0);
        playTone(380, 0.08, "triangle", 0.08, 0.09);
        break;
      case "check":
        playTone(580, 0.14, "sine", 0.08, 0);
        playTone(760, 0.18, "triangle", 0.07, 0.07);
        break;
      case "gameover":
        playTone(440, 0.22, "triangle", 0.09, 0);
        playTone(554, 0.22, "triangle", 0.09, 0.12);
        playTone(659, 0.35, "triangle", 0.1, 0.24);
        break;
    }
  } catch {
    // ignore audio restrictions
  }
}
