import { useEffect, useRef, useState } from 'react';

const FREQUENCIES = [
  { hz: 28, label: '28 HZ', cycles: 2.2, speed: 0.018 },
  { hz: 40, label: '40 HZ', cycles: 3.6, speed: 0.026 },
  { hz: 55, label: '55 HZ', cycles: 5.2, speed: 0.036 },
] as const;

export function WaveVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeHz, setActiveHz] = useState<number>(40);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;
    const preset = FREQUENCIES.find((f) => f.hz === activeHz) ?? FREQUENCIES[1];

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const w = Math.round(rect.width * dpr);
        const h = Math.round(rect.height * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }

        ctx.clearRect(0, 0, w, h);
        const midY = h / 2;
        const amp = h * 0.3;

        // Subtle baseline hairline
        ctx.strokeStyle = 'rgba(242, 238, 228, 0.1)';
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.moveTo(0, midY);
        ctx.lineTo(w, midY);
        ctx.stroke();

        // Secondary harmonic trace
        ctx.strokeStyle = 'rgba(242, 238, 228, 0.22)';
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3 * dpr) {
          const norm = x / w;
          const env = Math.sin(norm * Math.PI);
          const y =
            midY +
            Math.sin(norm * Math.PI * 2 * (preset.cycles * 1.5) - phase * 1.4) * (amp * 0.48) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Primary crisp white subharmonic standing wave (Vol. 2 handbill style)
        ctx.strokeStyle = 'rgba(242, 240, 234, 0.92)';
        ctx.lineWidth = 1.65 * dpr;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2 * dpr) {
          const norm = x / w;
          const env = Math.sin(norm * Math.PI);
          const y =
            midY +
            Math.sin(norm * Math.PI * 2 * preset.cycles + phase) * amp * env +
            Math.sin(norm * Math.PI * 4 * preset.cycles - phase * 0.7) * (amp * 0.22) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      phase += preset.speed;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeHz]);

  return (
    <div className="wave-band" aria-label="Subharmonic frequency oscilloscope">
      <div className="container wave-band__inner">
        <span className="mono-label">SUBHARMONIC MONITOR // {activeHz} HZ</span>
        <div className="wave-band__canvas-wrap">
          <canvas ref={canvasRef} className="wave-band__canvas" />
        </div>
        <div className="wave-band__controls" role="group" aria-label="Select monitor frequency">
          {FREQUENCIES.map((freq) => (
            <button
              key={freq.hz}
              id={`freq-btn-${freq.hz}`}
              type="button"
              className={`freq-btn ${activeHz === freq.hz ? 'freq-btn--active' : ''}`}
              onClick={() => setActiveHz(freq.hz)}
            >
              {freq.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
