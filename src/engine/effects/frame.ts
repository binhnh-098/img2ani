import { Graphics, type Application, type Container } from 'pixi.js';
import { easeInOutSine } from '../easing';
import type { Effect, RenderCtx } from './types';

function drawCorner(g: Graphics, ox: number, oy: number, sx: 1 | -1, sy: 1 | -1, u: number) {
  const tx = (lx: number, ly: number) => ({ x: ox + sx * lx * u, y: oy + sy * ly * u });

  const p0 = tx(0, 90);
  const p1 = tx(90, 0);
  const cp = tx(0, 0);
  g.moveTo(p0.x, p0.y)
    .quadraticCurveTo(cp.x, cp.y, p1.x, p1.y)
    .stroke({
      width: 2 * u,
      color: 0xd9ad55,
    });

  const q0 = tx(14, 60);
  const q1 = tx(60, 14);
  const qcp = tx(14, 14);
  g.moveTo(q0.x, q0.y)
    .quadraticCurveTo(qcp.x, qcp.y, q1.x, q1.y)
    .stroke({
      width: 2 * u,
      color: 0xd9ad55,
    });

  const dot = tx(24, 24);
  g.circle(dot.x, dot.y, 7 * u).fill({ color: 0xd9ad55 });

  const leaves: Array<[number, number, number]> = [
    [100, 0, 0],
    [0, 100, 1.57],
    [62, 26, 0.6],
    [26, 62, 0.97],
  ];
  for (const [lx, ly, rot] of leaves) {
    const p = tx(lx, ly);
    const angle = rot * sx * sy;
    const rx = 12 * u;
    const ry = 4.5 * u;
    const steps = 16;
    g.moveTo(p.x + rx * Math.cos(angle), p.y + rx * Math.sin(angle));
    for (let i = 1; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const ex = p.x + rx * Math.cos(a) * Math.cos(angle) - ry * Math.sin(a) * Math.sin(angle);
      const ey = p.y + rx * Math.cos(a) * Math.sin(angle) + ry * Math.sin(a) * Math.cos(angle);
      g.lineTo(ex, ey);
    }
    g.fill({ color: 0xd9ad55, alpha: 0.85 });
  }
}

export function createFrame(): Effect {
  let g: Graphics;

  return {
    id: 'frame',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const m = 0.04 * Math.min(ctx.W, ctx.H);
      const u = ctx.u;

      g.alpha = Math.max(0, easeInOutSine(t / 1.2));

      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({ width: 3 * u, color: 0xa8762a });
      g.rect(m + 9 * u, m + 9 * u, ctx.W - 2 * m - 18 * u, ctx.H - 2 * m - 18 * u).stroke({
        width: 1.2 * u,
        color: 0xa8762a,
      });

      const corners: Array<[1 | -1, 1 | -1, number, number]> = [
        [1, 1, m + 16 * u, m + 16 * u],
        [-1, 1, ctx.W - m - 16 * u, m + 16 * u],
        [1, -1, m + 16 * u, ctx.H - m - 16 * u],
        [-1, -1, ctx.W - m - 16 * u, ctx.H - m - 16 * u],
      ];
      for (const [sx, sy, ox, oy] of corners) {
        drawCorner(g, ox, oy, sx, sy, u);
      }

      g.circle(ctx.W / 2, m + 13 * u, 13 * u).fill({ color: 0xff8cb0, alpha: 0.9 });
    },
    destroy() {
      g?.destroy();
    },
  };
}
