import { Graphics, type Application, type Container } from 'pixi.js';
import { clamp } from '../easing';
import type { Effect, RenderCtx } from './types';

export function createFade(): Effect {
  let g: Graphics;

  return {
    id: 'fade',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const alpha = clamp(Math.max(1 - t / 0.5, (t - (ctx.T - 0.7)) / 0.7), 0, 1);
      if (alpha <= 0) return;
      g.rect(0, 0, ctx.W, ctx.H).fill({ color: 0x000000, alpha });
    },
    destroy() {
      g?.destroy();
    },
  };
}
