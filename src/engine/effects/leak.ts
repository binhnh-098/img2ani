import { Sprite, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { leakTexture } from '../textures';

const COLORS: Array<[string, string]> = [
  ['#ff8c3c', 'orange'],
  ['#ff5a8c', 'pink'],
  ['#ffc85a', 'gold'],
];

export function createLeak(): Effect {
  let sprites: Sprite[] = [];

  return {
    id: 'leak',
    layer: 'add',
    init(_app: Application, parent: Container) {
      sprites = COLORS.map(([color, key]) => {
        const sp = new Sprite(leakTexture(color, key));
        sp.anchor.set(0.5);
        parent.addChild(sp);
        return sp;
      });
    },
    update(t: number, ctx: RenderCtx) {
      const r = 1.1 * Math.max(ctx.W, ctx.H);
      for (let j = 0; j < sprites.length; j++) {
        const sp = sprites[j];
        const x = ctx.W * (0.5 + 0.55 * Math.sin(0.27 * t + 2.1 * j));
        const y = ctx.H * (0.5 + 0.45 * Math.cos(0.21 * t + 1.3 * j));
        const alpha = Math.max(0, 0.22 + 0.12 * Math.sin(0.8 * t + j));
        sp.position.set(x, y);
        sp.width = r;
        sp.height = r;
        sp.alpha = alpha * 0.9;
      }
    },
    destroy() {
      for (const sp of sprites) sp.destroy();
      sprites = [];
    },
  };
}
