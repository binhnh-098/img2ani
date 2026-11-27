import { Sprite, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { mod } from '../easing';
import { petalTexture } from '../textures';

export function createPetal(): Effect {
  let sprites: Sprite[] = [];

  return {
    id: 'petal',
    layer: 'normal',
    init(_app: Application, parent: Container) {
      const tex = petalTexture();
      sprites = Array.from({ length: 26 }, () => {
        const sp = new Sprite(tex);
        sp.anchor.set(0.5);
        sp.visible = false;
        parent.addChild(sp);
        return sp;
      });
    },
    update(t: number, ctx: RenderCtx) {
      const N = Math.round(26 * (ctx.density / 100));
      for (let j = 0; j < sprites.length; j++) {
        const sp = sprites[j];
        if (j >= N) {
          sp.visible = false;
          continue;
        }
        const pt = pAt(120 + j);
        const r = (10 + 12 * pt.s) * ctx.u;
        const fall = (40 + 55 * pt.v) * ctx.u;
        const y = mod(pt.y * (ctx.H + 40) + t * fall, ctx.H + 40) - 20;
        const x =
          mod(
            pt.x * ctx.W + Math.sin(t * (0.7 + pt.v) + pt.p) * 45 * ctx.u + 12 * ctx.u * t,
            ctx.W + 40,
          ) - 20;
        const wobble = Math.sin(2 * t + pt.p);
        sp.visible = true;
        sp.position.set(x, y);
        sp.width = r * 2.2;
        sp.height = r * 2.2 * (0.5 + 0.5 * Math.abs(wobble));
        sp.rotation = t * (0.8 + pt.v) + pt.p;
        sp.alpha = 0.95;
      }
    },
    destroy() {
      for (const sp of sprites) sp.destroy();
      sprites = [];
    },
  };
}
