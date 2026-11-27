import type { Background } from '../state/project.svelte';

interface BgStops {
  c0: string;
  c1: string;
  c2: string;
}

const STOPS: Record<Exclude<Background, 'sample'>, BgStops> = {
  night: { c0: '#2a1a3a', c1: '#0b0710', c2: '#000000' },
  velvet: { c0: '#7a3d78', c1: '#3a1740', c2: '#16081a' },
  blush: { c0: '#ffe1e8', c1: '#f3a9bd', c2: '#a8566f' },
  ivory: { c0: '#fff8ec', c1: '#ecd9b8', c2: '#a88a5c' },
};

const cache = new Map<string, HTMLCanvasElement>();

export function makeBg(bg: Exclude<Background, 'sample'>): HTMLCanvasElement {
  const cached = cache.get(bg);
  if (cached) return cached;

  const W = 1600;
  const H = 1000;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const { c0, c1, c2 } = STOPS[bg];
  const grad = ctx.createRadialGradient(800, 440, 40, 800, 500, 1000);
  grad.addColorStop(0, c0);
  grad.addColorStop(0.55, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 40; i++) {
    const x = 40 * i + ((13 * i) % 17);
    const width = 14 + 6 * (i % 4);
    const alpha = 0.012 + 0.02 * (i % 3);
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.fillRect(x, 0, width, H);
  }

  cache.set(bg, canvas);
  return canvas;
}
