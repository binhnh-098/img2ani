import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { easeInOutSine } from '../easing';

function heartPoint(theta: number): { hx: number; hy: number } {
  const hx = 16 * Math.pow(Math.sin(theta), 3);
  const hy = -(
    13 * Math.cos(theta) -
    5 * Math.cos(2 * theta) -
    2 * Math.cos(3 * theta) -
    Math.cos(4 * theta)
  );
  return { hx, hy };
}

export function createGoldheart(): Effect {
  let g: Graphics;

  return {
    id: 'goldheart',
    layer: 'add',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const M = Math.min(ctx.W, ctx.H);
      const N = Math.min(400, Math.round(150 * (ctx.density / 100)));
      const sc = 0.0125 * M * (1 + 0.04 * Math.sin(2.4 * t));
      const cx = ctx.W / 2;
      const cy = 0.46 * ctx.H;

      g.circle(cx, cy, 0.32 * M).fill({ color: 0xffd766, alpha: 0.3 * easeInOutSine(t / 2) });

      for (let j = 0; j < N; j++) {
        const pt = pAt((3 * j + 17) % 400);
        const theta = (2 * Math.PI * j) / N;
        const { hx, hy } = heartPoint(theta);
        const targetX = cx + hx * sc + Math.sin(1.5 * t + pt.p) * 3 * ctx.u;
        const targetY = cy + hy * sc + Math.cos(1.3 * t + pt.p) * 3 * ctx.u;
        const startX = pt.x * ctx.W;
        const startY = pt.y * ctx.H;
        const e = easeInOutSine((t - 0.6 * pt.v) / 1.6);
        const x = startX + (targetX - startX) * e;
        const y = startY + (targetY - startY) * e;
        const r = (5 + 7 * pt.s) * ctx.u;
        const alpha = 0.45 + 0.55 * Math.pow(Math.max(0, Math.sin(t * (2 + 3 * pt.v) + pt.p)), 2);
        g.circle(x, y, r).fill({ color: 0xffd766, alpha: Math.max(0, alpha) });
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
