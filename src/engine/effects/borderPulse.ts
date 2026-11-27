import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { easeInOutSine } from '../easing';

export function createBorderPulse(): Effect {
  let g: Graphics;

  return {
    id: 'borderPulse',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      g.alpha = Math.max(0, easeInOutSine(t / 1));

      const u = ctx.u;
      const breath = 0.5 + 0.5 * Math.sin(t * 1.1);

      const baseMargin = 0.022 * Math.min(ctx.W, ctx.H);
      const drift = breath * 6 * u;
      const m = baseMargin + drift;

      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: (5 + 6 * breath) * u,
        color: 0xfff3d6,
        alpha: 0.12 + 0.1 * breath,
      });
      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 1.6 * u,
        color: 0xffe8b0,
        alpha: 0.55 + 0.25 * breath,
      });
    },
    destroy() {
      g?.destroy();
    },
  };
}
