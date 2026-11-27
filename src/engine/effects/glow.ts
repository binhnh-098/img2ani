import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';

export function createGlow(): Effect {
  let g: Graphics;

  return {
    id: 'glow',
    layer: 'add',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const alpha = 0.05 + 0.05 * Math.sin(2.2 * t);
      g.rect(0, 0, ctx.W, ctx.H).fill({ color: 0xffbe82, alpha: Math.max(0, alpha) });
    },
    destroy() {
      g?.destroy();
    },
  };
}
