import { Graphics, type Application, type Container } from 'pixi.js';
import { easeInOutSine } from '../easing';
import type { Effect, RenderCtx } from './types';

export function createBorderPolaroid(): Effect {
  let g: Graphics;

  return {
    id: 'borderPolaroid',
    layer: 'post',
    init(_app: Application, parent: Container) {
      g = new Graphics();
      parent.addChild(g);
    },
    update(t: number, ctx: RenderCtx) {
      g.clear();
      g.alpha = Math.max(0, easeInOutSine(t / 1));

      const side = 0.045 * Math.min(ctx.W, ctx.H);
      const bottom = side * 3.2;
      const color = 0xfffdf7;
      const paperAlpha = 0.97;
      const u = ctx.u;

      // bóng mờ ngoài viền giấy để nổi bật trên mọi nền sáng/tối
      g.rect(0, 0, ctx.W, ctx.H).stroke({ width: 3 * u, color: 0x000000, alpha: 0.1 });

      // 4 dải giấy trắng kiểu polaroid: trên/trái/phải mỏng, dưới dày
      g.rect(0, 0, ctx.W, side).fill({ color, alpha: paperAlpha }); // trên
      g.rect(0, ctx.H - bottom, ctx.W, bottom).fill({ color, alpha: paperAlpha }); // dưới
      g.rect(0, 0, side, ctx.H).fill({ color, alpha: paperAlpha }); // trái
      g.rect(ctx.W - side, 0, side, ctx.H).fill({ color, alpha: paperAlpha }); // phải

      // viền xám mảnh phân tách ảnh với khung giấy
      g.rect(side, side, ctx.W - 2 * side, ctx.H - side - bottom).stroke({
        width: 1.5 * u,
        color: 0xc9bfa8,
        alpha: 0.8,
      });
    },
    destroy() {
      g?.destroy();
    },
  };
}
