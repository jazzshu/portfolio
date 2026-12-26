import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, CloudRain, Flame } from 'lucide-react';

export interface AmbientAudioProps {
  className?: string;
}

type SoundMode = 'off' | 'rain' | 'hearth';

interface AudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  activeNodes: AudioNode[];
  crackleTimer: number | null;
}

function createNoiseBuffer(ctx: AudioContext, type: 'pink' | 'brown', seconds = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * seconds;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'brown') {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.8;
    }
  } else {
    // Voss-McCartney inspired pink noise filter
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
  }

  return buffer;
}

export const AmbientAudio: React.FC<AmbientAudioProps> = ({ className = '' }) => {
  const [mode, setMode] = useState<SoundMode>('off');
  const [volume, setVolume] = useState<number>(0.45);
  const [open, setOpen] = useState<boolean>(false);

  const engineRef = useRef<AudioEngine | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const stopActiveSources = useCallback((engine: AudioEngine) => {
    if (engine.crackleTimer !== null) {
      window.clearTimeout(engine.crackleTimer);
      engine.crackleTimer = null;
    }
    engine.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    engine.activeNodes = [];
  }, []);

  const ensureEngine = useCallback((): AudioEngine | null => {
    if (typeof window === 'undefined') return null;
    if (engineRef.current) return engineRef.current;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);

    const engine: AudioEngine = {
      ctx,
      masterGain,
      activeNodes: [],
      crackleTimer: null,
    };
    engineRef.current = engine;
    return engine;
  }, []);

  const scheduleCrackle = useCallback((engine: AudioEngine) => {
    const triggerPop = () => {
      if (!engineRef.current || engineRef.current !== engine) return;
      const { ctx, masterGain } = engine;
      if (ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const dur = 0.012 + Math.random() * 0.022;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.2);
        ch[i] = (Math.random() * 2 - 1) * env;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600 + Math.random() * 2200, now);
      bp.Q.setValueAtTime(2.4, now);

      const popGain = ctx.createGain();
      popGain.gain.setValueAtTime(0.06 + Math.random() * 0.1, now);

      src.connect(bp);
      bp.connect(popGain);
      popGain.connect(masterGain);

      src.start(now);
      src.stop(now + dur + 0.01);

      const nextDelay = 280 + Math.random() * 1450;
      engine.crackleTimer = window.setTimeout(triggerPop, nextDelay);
    };

    engine.crackleTimer = window.setTimeout(triggerPop, 400 + Math.random() * 600);
  }, []);

  const applyMode = useCallback(
    async (nextMode: SoundMode, targetVolume: number) => {
      if (nextMode === 'off') {
        const engine = engineRef.current;
        if (engine) {
          const now = engine.ctx.currentTime;
          engine.masterGain.gain.cancelScheduledValues(now);
          engine.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
          window.setTimeout(() => {
            if (engineRef.current) {
              stopActiveSources(engineRef.current);
            }
          }, 360);
        }
        setMode('off');
        return;
      }

      const engine = ensureEngine();
      if (!engine) return;

      if (engine.ctx.state === 'suspended') {
        await engine.ctx.resume();
      }

      stopActiveSources(engine);

      const { ctx, masterGain } = engine;
      const now = ctx.currentTime;

      if (nextMode === 'rain') {
        // Gentle evening rain: filtered pink noise + soft low-end warmth + slow swell LFO
        const pinkSrc = ctx.createBufferSource();
        pinkSrc.buffer = createNoiseBuffer(ctx, 'pink', 5);
        pinkSrc.loop = true;

        const lowpass = ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.setValueAtTime(980, now);
        lowpass.Q.setValueAtTime(0.6, now);

        const highpass = ctx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.setValueAtTime(140, now);

        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.11, now);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(160, now);
        lfo.connect(lfoGain);
        lfoGain.connect(lowpass.frequency);

        const rainGain = ctx.createGain();
        rainGain.gain.setValueAtTime(0.65, now);

        pinkSrc.connect(highpass);
        highpass.connect(lowpass);
        lowpass.connect(rainGain);
        rainGain.connect(masterGain);

        pinkSrc.start(now);
        lfo.start(now);
        engine.activeNodes.push(pinkSrc, highpass, lowpass, lfo, lfoGain, rainGain);
      } else if (nextMode === 'hearth') {
        // Warm fireplace: deep brown noise rumble + subtle rain backdrop + soft procedural crackles
        const brownSrc = ctx.createBufferSource();
        brownSrc.buffer = createNoiseBuffer(ctx, 'brown', 5);
        brownSrc.loop = true;

        const rumbleLP = ctx.createBiquadFilter();
        rumbleLP.type = 'lowpass';
        rumbleLP.frequency.setValueAtTime(210, now);
        rumbleLP.Q.setValueAtTime(0.8, now);

        const hearthGain = ctx.createGain();
        hearthGain.gain.setValueAtTime(0.75, now);

        brownSrc.connect(rumbleLP);
        rumbleLP.connect(hearthGain);
        hearthGain.connect(masterGain);

        brownSrc.start(now);
        engine.activeNodes.push(brownSrc, rumbleLP, hearthGain);
        scheduleCrackle(engine);
      }

      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.linearRampToValueAtTime(Math.max(0.02, targetVolume * 0.55), now + 0.6);
      setMode(nextMode);
    },
    [ensureEngine, scheduleCrackle, stopActiveSources]
  );

  // Smooth volume adjustments while playing
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || mode === 'off') return;
    const now = engine.ctx.currentTime;
    engine.masterGain.gain.setTargetAtTime(Math.max(0.01, volume * 0.55), now, 0.08);
  }, [volume, mode]);

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      const engine = engineRef.current;
      if (engine) {
        stopActiveSources(engine);
        engine.ctx.close().catch(() => {});
        engineRef.current = null;
      }
    };
  }, [stopActiveSources]);

  const isPlaying = mode !== 'off';

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Ambient soundscape (${mode === 'off' ? 'muted' : mode})`}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200 cursor-pointer"
        style={{
          backgroundColor: isPlaying
            ? 'var(--accent-soft, rgba(232, 168, 108, 0.16))'
            : 'var(--card, #211D25)',
          borderColor: isPlaying ? 'var(--accent, #E8A86C)' : 'var(--border, #322B38)',
          color: isPlaying ? 'var(--accent, #E8A86C)' : 'var(--muted, #B8A99A)',
        }}
      >
        {mode === 'off' && <VolumeX className="w-3.5 h-3.5" />}
        {mode === 'rain' && <CloudRain className="w-3.5 h-3.5" />}
        {mode === 'hearth' && <Flame className="w-3.5 h-3.5" />}
        <span className="hidden sm:inline">
          {mode === 'off' ? 'Ambience' : mode === 'rain' ? 'Soft Rain' : 'Warm Hearth'}
        </span>
        {isPlaying && (
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--sage, #8AB896)' }}
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Cozy ambient soundscape controls"
          className="absolute right-0 mt-2 w-60 rounded-2xl border p-3.5 shadow-xl z-50 space-y-3"
          style={{
            backgroundColor: 'var(--card, #211D25)',
            borderColor: 'var(--border, #322B38)',
            boxShadow: '0 16px 36px -12px rgba(0,0,0,0.45)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: 'var(--fg, #F3EAE0)' }}>
              Cozy Soundscape
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--muted, #B8A99A)' }}>
              Web Audio
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                { id: 'off', label: 'Off', desc: 'Silent study', Icon: VolumeX },
                { id: 'rain', label: 'Soft Rain', desc: 'Evening rainfall outside', Icon: CloudRain },
                { id: 'hearth', label: 'Warm Hearth', desc: 'Low ember & gentle crackle', Icon: Flame },
              ] as const
            ).map(({ id, label, desc, Icon }) => {
              const selected = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => applyMode(id, volume)}
                  className="flex items-center gap-2.5 w-full text-left px-2.5 py-2 rounded-xl border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected
                      ? 'var(--accent-soft, rgba(232, 168, 108, 0.14))'
                      : 'var(--bg, #17151A)',
                    borderColor: selected ? 'var(--accent, #E8A86C)' : 'var(--border, #322B38)',
                  }}
                >
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{ color: selected ? 'var(--accent, #E8A86C)' : 'var(--muted, #B8A99A)' }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-medium" style={{ color: 'var(--fg, #F3EAE0)' }}>
                      {label}
                    </div>
                    <div className="text-[10px] truncate" style={{ color: 'var(--muted, #B8A99A)' }}>
                      {desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Volume slider */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--muted, #B8A99A)' }}>
              <span className="inline-flex items-center gap-1">
                <Volume2 className="w-3 h-3" />
                Volume
              </span>
              <span className="font-mono">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Ambient soundscape volume"
              className="w-full cursor-pointer"
              style={{ accentColor: 'var(--accent, #E8A86C)' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AmbientAudio;
