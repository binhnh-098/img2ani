import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { mod } from '../easing';

export function createTunnel(): Effect {
  let g: Graphics;

  return {
    id: 'tunnel',
    layer: 'add',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const M = Math.min(ctx.W, ctx.H);
      const cx = ctx.W / 2;
      const cy = ctx.H / 2;
      const maxD = 0.6 * Math.hypot(ctx.W, ctx.H);
      const N = Math.round(170 * (ctx.density / 100));

      g.circle(cx, cy, 0.35 * M).fill({ color: 0xffd79c, alpha: 0.35 });

      for (let j = 0; j < N; j++) {
        const pt = pAt((7 * j + 240) % 400);
        const a = pt.p + 2.399 * j + 0.15 * t;
        const z = mod(pt.y + 0.37 * j - 0.2 * t * (0.6 + pt.v), 1);
        const f = 0.6 + 0.4 * pt.s;
        const d = ((0.05 * M) / (z + 0.03)) * f;
        if (d > maxD) continue;
        const x = cx + Math.cos(a) * d;
        const y = cy + Math.sin(a) * d;
        const r = Math.min(30 * ctx.u, ((1.4 + 2.6 * pt.s) * ctx.u) / (z + 0.12));
        const alpha = (1 - z) * 0.9;

        const d2 = ((0.05 * M) / (z + 0.09)) * f;
        const x2 = cx + Math.cos(a) * d2;
        const y2 = cy + Math.sin(a) * d2;
        const lineAlpha = (1 - z) * 0.5 * Math.min(1, 5 * z);
        g.moveTo(x2, y2)
          .lineTo(x, y)
          .stroke({
            width: Math.min(2.2 * ctx.u, 0.3 * r),
            color: 0xffd796,
            alpha: Math.max(0, lineAlpha),
          });

        g.circle(x, y, r).fill({ color: 0xffe6b8, alpha: Math.max(0, alpha) });
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
