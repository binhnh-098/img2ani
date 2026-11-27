import { Graphics, type Application, type Container } from 'pixi.js';
import { easeInOutSine } from '../easing';
import type { Effect, RenderCtx } from './types';

function hslToHex(h: number, s: number, l: number): number {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const R = Math.round((r + m) * 255);
  const G = Math.round((g + m) * 255);
  const B = Math.round((b + m) * 255);
  return (R << 16) | (G << 8) | B;
}

export function createBorderNeon(): Effect {
  let g: Graphics;

  return {
    id: 'borderNeon',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      g.blendMode = 'add';
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      g.alpha = Math.max(0, easeInOutSine(t / 0.6));

      const m = 0.02 * Math.min(ctx.W, ctx.H);
      const u = ctx.u;
      const hue = (t * 55) % 360;
      const color = hslToHex(hue, 0.9, 0.6);
      const pulse = 0.8 + 0.2 * Math.sin(t * 3);

      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 26 * u,
        color,
        alpha: 0.35 * pulse,
      });
      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 12 * u,
        color,
        alpha: 0.75 * pulse,
      });
      g.rect(m, m, ctx.W - 2 * m, ctx.H - 2 * m).stroke({
        width: 4 * u,
        color: 0xffffff,
        alpha: 0.95 * pulse,
      });
    },
    destroy() {
      g?.destroy();
    },
  };
}
