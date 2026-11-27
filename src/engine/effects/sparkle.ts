import { Sprite, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { starTexture } from '../textures';

export function createSparkle(): Effect {
  let sprites: Sprite[] = [];
  let layer: Container;

  return {
    id: 'sparkle',
    layer: 'add',
    init(_app: Application, parent: Container) {
      layer = parent;
      const tex = starTexture();
      sprites = Array.from({ length: 55 }, () => {
        const sp = new Sprite(tex);
        sp.anchor.set(0.5);
        sp.visible = false;
        layer.addChild(sp);
        return sp;
      });
    },
    update(t: number, ctx: RenderCtx) {
      const N = Math.round(55 * (ctx.density / 100));
      for (let j = 0; j < sprites.length; j++) {
        const sp = sprites[j];
        if (j >= N) {
          sp.visible = false;
          continue;
        }
        const pt = pAt(50 + j);
        const raw = Math.max(0, Math.sin(t * (1.4 + 2.6 * pt.v) + pt.p));
        const a5 = Math.pow(raw, 5);
        if (a5 < 0.02) {
          sp.visible = false;
          continue;
        }
        const r = (8 + 18 * pt.s) * ctx.u;
        sp.visible = true;
        sp.position.set(pt.x * ctx.W, pt.y * ctx.H);
        sp.width = r * 5.2;
        sp.height = r * 5.2;
        sp.rotation = t * (0.3 + pt.v * 0.4) + pt.p;
        sp.alpha = a5;
      }
    },
    destroy() {
      for (const sp of sprites) sp.destroy();
      sprites = [];
    },
  };
}
