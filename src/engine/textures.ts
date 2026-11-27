import { Texture } from 'pixi.js';

const cache = new Map<string, Texture>();

function canvasTexture(key: string, size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void): Texture {
  const cached = cache.get(key);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, size);
  const tex = Texture.from(canvas);
  cache.set(key, tex);
  return tex;
}

function radialBlob(
  ctx: CanvasRenderingContext2D,
  s: number,
  stops: Array<[number, string]>,
) {
  const grad = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  for (const [offset, color] of stops) grad.addColorStop(offset, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, s, s);
}

export function starTexture(): Texture {
  return canvasTexture('star', 128, (ctx, s) => {
    const cx = s / 2;
    const cy = s / 2;
    ctx.save();
    radialBlob(ctx, s, [
      [0, 'rgba(255,250,230,0.55)'],
      [0.35, 'rgba(255,240,200,0.18)'],
      [1, 'rgba(255,240,200,0)'],
    ]);
    ctx.translate(cx, cy);
    const spikes = 4;
    const outer = s * 0.42;
    const inner = s * 0.09;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (Math.PI / spikes) * i - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, outer);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.4, '#fff3cf');
    grad.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  });
}

export function bokehTexture(color: string, key: string): Texture {
  return canvasTexture(`bokeh-${key}`, 96, (ctx, s) => {
    radialBlob(ctx, s, [
      [0, hexToRgba(color, 0.85)],
      [0.55, hexToRgba(color, 0.32)],
      [0.8, hexToRgba(color, 0.1)],
      [1, hexToRgba(color, 0)],
    ]);
  });
}

export function petalTexture(): Texture {
  return canvasTexture('petal', 96, (ctx, s) => {
    ctx.save();
    ctx.translate(s / 2, s / 2);
    ctx.scale(1, 1.4);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.38);
    ctx.quadraticCurveTo(s * 0.32, -s * 0.1, 0, s * 0.38);
    ctx.quadraticCurveTo(-s * 0.32, -s * 0.1, 0, -s * 0.38);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, -s * 0.38, 0, s * 0.38);
    grad.addColorStop(0, '#ffeaf0');
    grad.addColorStop(0.5, '#f8a8c2');
    grad.addColorStop(1, '#e8789f');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  });
}

export function heartTexture(): Texture {
  return canvasTexture('heart-particle', 96, (ctx, s) => {
    ctx.save();
    radialBlob(ctx, s, [
      [0, 'rgba(255,111,145,0.3)'],
      [0.6, 'rgba(255,111,145,0.08)'],
      [1, 'rgba(255,111,145,0)'],
    ]);
    ctx.translate(s / 2, s * 0.42);
    ctx.scale(s / 32, s / 32);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-14, -8, -14, -2, 0, 10);
    ctx.bezierCurveTo(14, -2, 14, -8, 0, 6);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, -8, 0, 10);
    grad.addColorStop(0, '#ffb3c6');
    grad.addColorStop(1, '#ff6f91');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  });
}

export function snowTexture(): Texture {
  return canvasTexture('snow-particle', 48, (ctx, s) => {
    radialBlob(ctx, s, [
      [0, 'rgba(255,255,255,0.95)'],
      [0.5, 'rgba(255,255,255,0.55)'],
      [1, 'rgba(255,255,255,0)'],
    ]);
  });
}

export function leakTexture(color: string, key: string): Texture {
  return canvasTexture(`leak-${key}`, 256, (ctx, s) => {
    radialBlob(ctx, s, [
      [0, hexToRgba(color, 0.9)],
      [0.4, hexToRgba(color, 0.35)],
      [1, hexToRgba(color, 0)],
    ]);
  });
}

export function fireworkParticleTexture(color: string, key: string): Texture {
  return canvasTexture(`fw-${key}`, 64, (ctx, s) => {
    radialBlob(ctx, s, [
      [0, '#ffffff'],
      [0.2, hexToRgba(color, 0.9)],
      [1, hexToRgba(color, 0)],
    ]);
  });
}

function hexToRgba(hex: string, alpha: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}
