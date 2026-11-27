import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { perimeterPoint } from './borderPath';
import { pAt } from '../random';
import { easeInOutSine } from '../easing';

const N = 36;
const COLORS = [0xfff0c2, 0xffd1dc, 0xcfe8ff, 0xd9ffd6];

export function createBorderTwinkle(): Effect {
  let g: Graphics;

  return {
    id: 'borderTwinkle',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      g.blendMode = 'add';
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      g.alpha = Math.max(0, easeInOutSine(t / 0.6));

      const m = 0.022 * Math.min(ctx.W, ctx.H);
      const u = ctx.u;

      // dây treo mảnh
      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 1 * u,
        color: 0x5a4a2a,
        alpha: 0.35,
      });

      for (let i = 0; i < N; i++) {
        const pt = pAt(300 + i);
        const p = perimeterPoint(ctx.W, ctx.H, m, i / N);
        const twinkle = Math.max(0, Math.sin(t * (1.6 + pt.v * 2.2) + pt.p));
        const brightness = 0.25 + 0.75 * Math.pow(twinkle, 3);
        const color = COLORS[i % COLORS.length];
        const r = (2.4 + 1.6 * pt.s) * u;

        g.circle(p.x, p.y, r * 2.6).fill({ color, alpha: 0.25 * brightness });
        g.circle(p.x, p.y, r).fill({ color: 0xffffff, alpha: Math.min(1, brightness) });
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
