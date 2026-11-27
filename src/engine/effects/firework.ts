import { Graphics, type Application, type Container } from 'pixi.js';
import type { Effect, RenderCtx } from './types';
import { hsh } from '../random';

const COLORS = [0xffe18c, 0xff8cb9, 0xffffff, 0xbee0ff];

export function createFirework(): Effect {
  let g: Graphics;

  return {
    id: 'firework',
    layer: 'add',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const n = Math.round(46 * Math.min(ctx.density / 100, 1.6));
      const bMin = Math.max(0, Math.ceil((t - 2.2) / 0.9));
      const bMax = Math.floor(t / 0.9);

      for (let b = bMin; b <= bMax; b++) {
        const a = t - b * 0.9;
        if (a < 0 || a > 2.2) continue;
        const h1 = hsh(b, 1);
        const h2 = hsh(b, 2);
        const h3 = hsh(b, 3);
        const h4 = hsh(b, 4);
        const cx = ctx.W * (0.15 + 0.7 * h1);
        const cy = ctx.H * (0.15 + 0.35 * h2);
        const color = COLORS[Math.floor(4 * h3) % 4];
        const fade = 1 - a / 2.2;

        if (a < 0.3) {
          const flashAlpha = (1 - a / 0.3) * 0.7;
          g.circle(cx, cy, 70 * ctx.u * (1 + 3 * a)).fill({
            color,
            alpha: Math.max(0, flashAlpha),
          });
        }

        for (let j = 0; j < n; j++) {
          const angle = (2 * Math.PI * j) / n + 6 * h4;
          const speed = (150 + 80 * hsh(b, j + 10)) * ctx.u;
          const dist = ((speed * (1 - Math.exp(-2.2 * a))) / 2.2) * 1.6;
          const dropY = 30 * ctx.u * a * a;
          const px = cx + Math.cos(angle) * dist;
          const py = cy + Math.sin(angle) * dist + dropY;

          for (let i = 0; i < 3; i++) {
            const tailA = Math.max(0, a - i * 0.05);
            const tailDist = ((speed * (1 - Math.exp(-2.2 * tailA))) / 2.2) * 1.6;
            const tailDropY = 30 * ctx.u * tailA * tailA;
            const tx = cx + Math.cos(angle) * tailDist;
            const ty = cy + Math.sin(angle) * tailDist + tailDropY;
            const r = (8 - 2 * i) * ctx.u * (0.6 + 0.6 * fade);
            const alpha = fade * (1 - 0.3 * i) * (0.7 + 0.3 * Math.sin(30 * a + j));
            const a2 = Math.max(0, alpha);
            if (i === 0) {
              g.circle(tx, ty, Math.max(0.1, r * 2.4)).fill({ color, alpha: a2 * 0.35 });
              g.circle(tx, ty, Math.max(0.1, r * 0.45)).fill({ color: 0xffffff, alpha: a2 });
            }
            g.circle(tx, ty, Math.max(0.1, r)).fill({ color, alpha: a2 });
          }
          void px;
          void py;
        }
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
