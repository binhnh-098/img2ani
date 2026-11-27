import { Sprite, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { mod } from '../easing';
import { snowTexture } from '../textures';

export function createSnow(): Effect {
  let sprites: Sprite[] = [];

  return {
    id: 'snow',
    layer: 'normal',
    init(_app: Application, parent: Container) {
      const tex = snowTexture();
      sprites = Array.from({ length: 90 }, () => {
        const sp = new Sprite(tex);
        sp.anchor.set(0.5);
        sp.visible = false;
        parent.addChild(sp);
        return sp;
      });
    },
    update(t: number, ctx: RenderCtx) {
      const N = Math.round(90 * (ctx.density / 100));
      for (let j = 0; j < sprites.length; j++) {
        const sp = sprites[j];
        if (j >= N) {
          sp.visible = false;
          continue;
        }
        const pt = pAt(200 + j);
        const r = (2 + 5 * pt.s) * ctx.u;
        const fall = (30 + 50 * pt.v) * ctx.u;
        const y = mod(pt.y * ctx.H + t * fall, ctx.H);
        const x = pt.x * ctx.W + Math.sin(t + pt.p) * 20 * ctx.u;
        sp.visible = true;
        sp.position.set(x, y);
        sp.width = r * 2.4;
        sp.height = r * 2.4;
        sp.alpha = 0.6 + 0.4 * pt.s;
      }
    },
    destroy() {
      for (const sp of sprites) sp.destroy();
      sprites = [];
    },
  };
}
