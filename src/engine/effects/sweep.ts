import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { mod } from '../easing';

export function createSweep(): Effect {
  let g: Graphics;

  return {
    id: 'sweep',
    layer: 'add',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const period = 4.5;
      const progress = mod(t, period) / period;
      const x = -0.4 * ctx.W + progress * 1.8 * ctx.W;
      const width = 0.24 * ctx.W;
      const angle = 0.35;
      const len = Math.max(ctx.W, ctx.H) * 2;

      const cx = x;
      const cy = ctx.H / 2;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const frac = i / (steps - 1);
        const off = (frac - 0.5) * width;
        const edgeAlpha = Math.max(0, 1 - Math.abs(frac - 0.5) * 2);
        const px1 = cx - dy * off - dx * len;
        const py1 = cy + dx * off - dy * len;
        const px2 = cx - dy * off + dx * len;
        const py2 = cy + dx * off + dy * len;
        g.moveTo(px1, py1)
          .lineTo(px2, py2)
          .stroke({ width: width / steps + 1, color: 0xfff0dc, alpha: 0.22 * edgeAlpha });
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
