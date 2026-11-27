import { Graphics, type Application, type Container } from 'pixi.js';
import { easeInOutSine } from '../easing';
import type { Effect, RenderCtx } from './types';

function drawSpray(g: Graphics, ox: number, oy: number, sx: 1 | -1, sy: 1 | -1, u: number) {
  const tx = (lx: number, ly: number) => ({ x: ox + sx * lx * u, y: oy + sy * ly * u });

  const p0 = tx(0, 0);
  const p1 = tx(70, 6);
  const c1 = tx(20, -18);
  const c2 = tx(48, 24);
  g.moveTo(p0.x, p0.y)
    .bezierCurveTo(c1.x, c1.y, c2.x, c2.y, p1.x, p1.y)
    .stroke({ width: 1.4 * u, color: 0x7fae74 });

  const leaves: Array<[number, number, number]> = [
    [16, -6, -0.5],
    [32, 2, -0.2],
    [48, 12, 0.1],
  ];
  for (const [lx, ly, rot] of leaves) {
    const p = tx(lx, ly);
    g.ellipse(p.x, p.y, 7 * u, 3 * u).fill({ color: 0x8fc47e, alpha: 0.85 });
    void rot;
  }

  const bloom = tx(4, -4);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    g.ellipse(bloom.x + Math.cos(a) * 5 * u, bloom.y + Math.sin(a) * 5 * u, 4 * u, 3 * u).fill({
      color: 0xf6a8c0,
      alpha: 0.9,
    });
  }
  g.circle(bloom.x, bloom.y, 3 * u).fill({ color: 0xfff1a8 });
}

export function createBorderFloral(): Effect {
  let g: Graphics;

  return {
    id: 'borderFloral',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      g.alpha = Math.max(0, easeInOutSine(t / 1.3));

      const u = ctx.u;
      const m = 0.03 * Math.min(ctx.W, ctx.H);

      const corners: Array<[1 | -1, 1 | -1, number, number]> = [
        [1, 1, m, m],
        [-1, 1, ctx.W - m, m],
        [1, -1, m, ctx.H - m],
        [-1, -1, ctx.W - m, ctx.H - m],
      ];
      for (const [sx, sy, ox, oy] of corners) {
        drawSpray(g, ox, oy, sx, sy, u);
      }
    },
    destroy() {
      g?.destroy();
    },
  };
}
