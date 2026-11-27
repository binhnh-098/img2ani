import { Sprite, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { pAt } from '../random';
import { mod } from '../easing';
import { bokehTexture } from '../textures';

const COLORS: Array<[string, string]> = [
  ['#ffd6a0', 'amber'],
  ['#ffbed2', 'rose'],
  ['#c8dcff', 'sky'],
];

export function createBokeh(): Effect {
  let sprites: Sprite[] = [];

  return {
    id: 'bokeh',
    layer: 'add',
    init(_app: Application, parent: Container) {
      sprites = Array.from({ length: 22 }, (_v, j) => {
        const [color, key] = COLORS[j % COLORS.length];
        const sp = new Sprite(bokehTexture(color, key));
        sp.anchor.set(0.5);
        sp.visible = false;
        parent.addChild(sp);
        return sp;
      });
    },
    update(t: number, ctx: RenderCtx) {
      const N = Math.round(22 * (ctx.density / 100));
      for (let j = 0; j < sprites.length; j++) {
        const sp = sprites[j];
        if (j >= N) {
          sp.visible = false;
          continue;
        }
        const pt = pAt(j);
        const r = (24 + 60 * pt.s) * ctx.u;
        const y = mod(pt.y * (ctx.H + 300) - t * (10 + 22 * pt.v) * ctx.u, ctx.H + 300) - 150;
        const x = pt.x * ctx.W + Math.sin(0.4 * t + pt.p) * 30 * ctx.u;
        const alpha = Math.max(0, 0.35 + 0.25 * Math.sin(t * (0.6 + pt.v) + pt.p));
        sp.visible = true;
        sp.position.set(x, y);
        sp.width = r * 2;
        sp.height = r * 2;
        sp.alpha = alpha;
      }
    },
    destroy() {
      for (const sp of sprites) sp.destroy();
      sprites = [];
    },
  };
}
