let cached: HTMLCanvasElement | null = null;

export function makeSampleImage(): HTMLCanvasElement {
  if (cached) return cached;

  const W = 1600;
  const H = 1000;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#f6c9d8');
  sky.addColorStop(0.6, '#f3ddc8');
  sky.addColorStop(1, '#e8d2c0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // cổng vòm
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(W * 0.25, H);
  ctx.lineTo(W * 0.25, H * 0.35);
  ctx.quadraticCurveTo(W * 0.5, H * 0.08, W * 0.75, H * 0.35);
  ctx.lineTo(W * 0.75, H);
  ctx.stroke();
  ctx.restore();

  // rèm hai bên
  for (const side of [0, 1]) {
    const x0 = side === 0 ? 0 : W;
    const dir = side === 0 ? 1 : -1;
    const grad = ctx.createLinearGradient(x0, 0, x0 + dir * W * 0.18, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0.9)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(side === 0 ? 0 : W - W * 0.18, 0, W * 0.18, H);
  }

  // cụm hoa
  function flowerCluster(cx: number, cy: number, scale: number) {
    const colors = ['#f6a8c0', '#f3c6d7', '#ffffff', '#e8899e'];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = scale * (18 + 10 * Math.sin(i * 2.1));
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r * 0.6;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.ellipse(x, y, scale * 16, scale * 11, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  flowerCluster(W * 0.25, H * 0.33, 1.2);
  flowerCluster(W * 0.75, H * 0.33, 1.2);

  // nền cỏ
  ctx.fillStyle = '#cdd9b0';
  ctx.fillRect(0, H * 0.86, W, H * 0.14);

  cached = canvas;
  return canvas;
}
