import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';

export function createVignette(): Effect {
  let g: Graphics;
  let lastKey = '';

  return {
    id: 'vignette',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(_t: number, ctx: RenderCtx) {
      const key = `${ctx.W}x${ctx.H}`;
      if (key === lastKey) return;
      lastKey = key;
      g.clear();
      const M = Math.min(ctx.W, ctx.H);
      const outer = 0.55 * Math.hypot(ctx.W, ctx.H);
      const inner = 0.35 * M;
      const cx = ctx.W / 2;
      const cy = ctx.H / 2;
      const steps = 40;
      for (let i = 0; i < steps; i++) {
        const f = i / (steps - 1);
        const r = inner + (outer - inner) * f;
        const alpha = (0.55 * f) / steps;
        const ringWidth = (outer - inner) / steps + 1;
        g.circle(cx, cy, r).stroke({ width: ringWidth, color: 0x000000, alpha });
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
