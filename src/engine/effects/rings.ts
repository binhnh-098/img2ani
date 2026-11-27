import { Graphics, type Application, type Container } from 'pixi.js';
import { easeInOutSine } from '../easing';
import type { Effect, RenderCtx } from './types';

interface RingSpec {
  x: number;
  y: number;
  tilt: number;
  theta: number;
}

function drawRing(g: Graphics, spec: RingSpec, R: number, u: number, withShadow: boolean) {
  const rx = R * Math.max(0.14, Math.abs(Math.cos(spec.theta)));
  const ry = R;
  if (withShadow) {
    g.ellipse(spec.x, spec.y + 4 * u, rx, ry).stroke({
      width: 0.16 * R,
      color: 0x000000,
      alpha: 0.4,
      cap: 'round',
    });
  }
  g.ellipse(spec.x, spec.y, rx, ry).stroke({ width: 0.16 * R, color: 0x7a4e10, cap: 'round' });
  g.ellipse(spec.x, spec.y, rx, ry).stroke({ width: 0.11 * R, color: 0xc8922f, cap: 'round' });
  g.ellipse(spec.x, spec.y, rx, ry).stroke({ width: 0.06 * R, color: 0xf6dc8c, cap: 'round' });
  g.ellipse(spec.x, spec.y, rx, ry).stroke({
    width: 0.02 * R,
    color: 0xffffff,
    alpha: 0.9,
    cap: 'round',
  });
}

export function createRings(): Effect {
  let g: Graphics;

  return {
    id: 'rings',
    layer: 'normal',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      const M = Math.min(ctx.W, ctx.H);
      const R = 0.11 * M;
      const cy = 0.24 * ctx.H;
      const alpha = easeInOutSine(t / 1);

      const a: RingSpec = {
        x: ctx.W / 2 - 0.55 * R,
        y: cy,
        tilt: -0.35,
        theta: 1.1 * t,
      };
      const b: RingSpec = {
        x: ctx.W / 2 + 0.55 * R,
        y: cy,
        tilt: 0.35,
        theta: 1.1 * t + 1.3,
      };

      g.alpha = Math.max(0, alpha);
      drawRing(g, a, R, ctx.u, true);
      drawRing(g, b, R, ctx.u, true);

      // nhẫn A lồng lên trên B (không bóng)
      const rxA = R * Math.max(0.14, Math.abs(Math.cos(a.theta)));
      g.arc(a.x, a.y, rxA, -0.2, 1.75).stroke({ width: 0.02 * R, color: 0xffffff, alpha: 0.9 });

      const diamondX = a.x + R * Math.sin(a.tilt);
      const diamondY = a.y - R * Math.cos(a.tilt);
      const dR = R * (0.35 + 0.15 * Math.sin(3 * t));
      g.circle(diamondX, diamondY, dR).fill({ color: 0xffffff, alpha: 0.9 });
    },
    destroy() {
      g?.destroy();
    },
  };
}
