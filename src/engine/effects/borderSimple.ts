import { Graphics, type Application, type Container } from 'pixi.js';
import { easeInOutSine } from '../easing';
import type { Effect, RenderCtx } from './types';

export function createBorderSimple(): Effect {
  let g: Graphics;

  return {
    id: 'borderSimple',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      g.alpha = Math.max(0, easeInOutSine(t / 1));

      const m = 0.025 * Math.min(ctx.W, ctx.H);
      const u = ctx.u;
      const shimmer = 0.85 + 0.15 * Math.sin(t * 0.8);

      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 5 * u,
        color: 0xd9ad55,
        alpha: shimmer,
      });
      g.rect(m + 8 * u, m + 8 * u, ctx.W - 2 * m - 16 * u, ctx.H - 2 * m - 16 * u).stroke({
        width: 1 * u,
        color: 0xf6dc8c,
        alpha: shimmer * 0.9,
      });
    },
    destroy() {
      g?.destroy();
    },
  };
}
