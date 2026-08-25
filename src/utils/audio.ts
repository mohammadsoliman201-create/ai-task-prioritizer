// Web Audio API generator for timer notifications and ambient focus sound generators

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Gentle 3-bell acoustic chime
export function playCompletionChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.15);

      gain.gain.setValueAtTime(0, now + index * 0.15);
      gain.gain.linearRampToValueAtTime(0.2, now + index * 0.15 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.15 + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + index * 0.15);
      osc.stop(now + index * 0.15 + 1.3);
    });
  } catch (e) {
    console.warn('Audio chime playback issue:', e);
  }
}

// Subtle tick / start sound
export function playButtonPing() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.09);
  } catch (e) {
    // Ignore silent audio block
  }
}

// Ambient Focus Sound Generator (Pink noise / soft rain)
class AmbientGenerator {
  private node: AudioNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying = false;
  private currentType: 'pink' | 'rain' | 'waves' | 'off' = 'off';

  start(type: 'pink' | 'rain' | 'waves') {
    this.stop();
    try {
      const ctx = getAudioContext();
      this.currentType = type;
      this.gainNode = ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.05, ctx.currentTime);

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      if (type === 'pink') {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
          b6 = white * 0.115926;
        }
      } else if (type === 'rain') {
        for (let i = 0; i < bufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * 0.08;
        }
      } else {
        // Binaural / gentle wave hum
        for (let i = 0; i < bufferSize; i++) {
          const t = i / ctx.sampleRate;
          output[i] = (Math.sin(2 * Math.PI * 136.1 * t) + Math.sin(2 * Math.PI * 144.1 * t)) * 0.04;
        }
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      if (type === 'rain') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);
      } else if (type === 'pink') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, ctx.currentTime);
      } else {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(200, ctx.currentTime);
      }

      whiteNoise.connect(filter);
      filter.connect(this.gainNode);
      this.gainNode.connect(ctx.destination);

      whiteNoise.start();
      this.node = whiteNoise;
      this.isPlaying = true;
    } catch (e) {
      console.warn('Could not start ambient noise', e);
    }
  }

  setVolume(vol: number) {
    if (this.gainNode && audioCtx) {
      this.gainNode.gain.setValueAtTime(Math.max(0, Math.min(0.2, vol)), audioCtx.currentTime);
    }
  }

  stop() {
    if (this.node) {
      try {
        (this.node as AudioBufferSourceNode).stop();
        this.node.disconnect();
      } catch (e) {
        // already stopped
      }
      this.node = null;
    }
    this.isPlaying = false;
    this.currentType = 'off';
  }

  getStatus() {
    return { isPlaying: this.isPlaying, type: this.currentType };
  }
}

export const ambientSound = new AmbientGenerator();
