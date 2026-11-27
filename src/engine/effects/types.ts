import type { Application, Container } from 'pixi.js';

export interface RenderCtx {
  W: number;
  H: number;
  u: number;
  T: number;
  density: number;
}

export interface Effect {
  id: string;
  layer: 'add' | 'normal' | 'post';
  init(app: Application, parent: Container, ctx: RenderCtx): void;
  update(t: number, ctx: RenderCtx): void;
  destroy(): void;
}
