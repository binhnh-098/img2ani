import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { perimeterPoint } from './borderPath';
import { easeInOutSine } from '../easing';

const TRAIL = 14;
const SPEED = 0.22; // vòng/giây

export function createBorderChase(): Effect {
  let g: Graphics;

  return {
    id: 'borderChase',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      g.blendMode = 'add';
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const alpha = Math.max(0, easeInOutSine(t / 0.6));
      g.alpha = alpha;

      const m = 0.02 * Math.min(ctx.W, ctx.H);
      const u = ctx.u;

      // đường ray mờ cho thấy toàn bộ viền
      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 1.5 * u,
        color: 0xffe3a0,
        alpha: 0.18,
      });

      const head = t * SPEED;
      for (let i = 0; i < TRAIL; i++) {
        const s = head - i * 0.012;
        const p = perimeterPoint(ctx.W, ctx.H, m, s);
        const fade = 1 - i / TRAIL;
        const r = (3 + 7 * fade) * u;
        g.circle(p.x, p.y, r * 2.4).fill({ color: 0xffd98c, alpha: 0.25 * fade });
        g.circle(p.x, p.y, r).fill({ color: 0xfff6d8, alpha: Math.min(1, fade * 1.3) });
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
