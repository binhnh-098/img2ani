import { Sprite, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { mod } from '../easing';
import { heartTexture } from '../textures';

export function createHeart(): Effect {
  let sprites: Sprite[] = [];

  return {
    id: 'heart',
    layer: 'normal',
    init(_app: Application, parent: Container) {
      const tex = heartTexture();
      sprites = Array.from({ length: 16 }, () => {
        const sp = new Sprite(tex);
        sp.anchor.set(0.5);
        sp.visible = false;
        parent.addChild(sp);
        return sp;
      });
    },
    update(t: number, ctx: RenderCtx) {
      const N = Math.round(16 * (ctx.density / 100));
      for (let j = 0; j < sprites.length; j++) {
        const sp = sprites[j];
        if (j >= N) {
          sp.visible = false;
          continue;
        }
        const pt = pAt(160 + j);
        const r = (10 + 16 * pt.s) * ctx.u;
        const rise = (35 + 40 * pt.v) * ctx.u;
        const y = mod(pt.y * ctx.H - t * rise, ctx.H);
        const x = pt.x * ctx.W + Math.sin(1.2 * t + pt.p) * 25 * ctx.u;
        const alpha = Math.max(0, Math.min(1, y / (0.5 * ctx.H)) * 0.9);
        sp.visible = true;
        sp.position.set(x, y);
        sp.width = r * 2.6;
        sp.height = r * 2.6;
        sp.alpha = alpha;
      }
    },
    destroy() {
      for (const sp of sprites) sp.destroy();
      sprites = [];
    },
  };
}
