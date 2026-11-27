import { Text, TextStyle, Container } from 'pixi.js';
import { clamp, easeInOutSine } from './easing';
import type { FontId } from '../state/project.svelte';
import type { RenderCtx } from './effects/types';

export interface TextOptions {
  title: string;
  subtitle: string;
  font: FontId;
  position: 'top' | 'center' | 'bottom';
  color: string;
}

const HANDWRITTEN: FontId[] = ['Great Vibes', 'Dancing Script'];

export class TextLayer {
  container = new Container();
  private titleText: Text | null = null;
  private subtitleText: Text | null = null;
  private lastKey = '';

  constructor(parent: Container) {
    parent.addChild(this.container);
  }

  private ensure(opts: TextOptions, ctx: RenderCtx) {
    const key = `${opts.title}|${opts.subtitle}|${opts.font}|${opts.color}|${ctx.W}|${ctx.H}`;
    if (key === this.lastKey) return;
    this.lastKey = key;

    this.titleText?.destroy();
    this.subtitleText?.destroy();
    this.container.removeChildren();

    if (!opts.title && !opts.subtitle) {
      this.titleText = null;
      this.subtitleText = null;
      return;
    }

    const titleSize = (HANDWRITTEN.includes(opts.font) ? 92 : 70) * ctx.u;
    const subtitleSize = 26 * ctx.u;

    if (opts.title) {
      const style = new TextStyle({
        fontFamily: opts.font,
        fontSize: titleSize,
        fill: opts.color,
        dropShadow: { color: 0x000000, alpha: 0.55, blur: 18 * ctx.u, distance: 0 },
      });
      this.titleText = new Text({ text: opts.title, style });
      this.titleText.anchor.set(0.5, 0.5);
      if (this.titleText.width > 0.88 * ctx.W) {
        const scale = (0.88 * ctx.W) / this.titleText.width;
        this.titleText.scale.set(scale);
      }
      this.container.addChild(this.titleText);
    }

    if (opts.subtitle) {
      const style = new TextStyle({
        fontFamily: 'Be Vietnam Pro',
        fontWeight: '500',
        fontSize: subtitleSize,
        fill: opts.color,
        dropShadow: { color: 0x000000, alpha: 0.55, blur: 18 * ctx.u, distance: 0 },
      });
      this.subtitleText = new Text({ text: opts.subtitle, style });
      this.subtitleText.anchor.set(0.5, 0.5);
      if (this.subtitleText.width > 0.85 * ctx.W) {
        const scale = (0.85 * ctx.W) / this.subtitleText.width;
        this.subtitleText.scale.set(scale);
      }
      this.container.addChild(this.subtitleText);
    }
  }

  update(t: number, opts: TextOptions, ctx: RenderCtx) {
    this.ensure(opts, ctx);
    if (!this.titleText && !this.subtitleText) return;

    const centerY =
      opts.position === 'top'
        ? 0.2 * ctx.H
        : opts.position === 'center'
          ? 0.48 * ctx.H
          : 0.78 * ctx.H;

    const titleAlpha = clamp(easeInOutSine((t - 0.4) / 1.2), 0, 1);
    const subtitleAlpha = clamp(easeInOutSine((t - 0.9) / 1.2), 0, 1);

    if (this.titleText) {
      this.titleText.alpha = titleAlpha;
      const drift = (1 - titleAlpha) * 24 * ctx.u;
      const titleHeight = this.titleText.height;
      const subtitleHeight = this.subtitleText?.height ?? 0;
      const gap = 0.75 * titleHeight + 0.6 * subtitleHeight;
      const titleY = this.subtitleText ? centerY - gap / 2 : centerY;
      this.titleText.position.set(ctx.W / 2, titleY + drift);
    }
    if (this.subtitleText) {
      this.subtitleText.alpha = subtitleAlpha;
      const drift = (1 - subtitleAlpha) * 24 * ctx.u * 1.5;
      const titleHeight = this.titleText?.height ?? 0;
      const subtitleHeight = this.subtitleText.height;
      const gap = 0.75 * titleHeight + 0.6 * subtitleHeight;
      const subtitleY = this.titleText ? centerY + gap / 2 : centerY;
      this.subtitleText.position.set(ctx.W / 2, subtitleY + drift);
    }
  }

  destroy() {
    this.titleText?.destroy();
    this.subtitleText?.destroy();
    this.container.destroy();
  }
}

export async function loadFonts(): Promise<void> {
  const fonts: FontId[] = ['Great Vibes', 'Dancing Script', 'Playfair Display', 'Be Vietnam Pro'];
  await Promise.all(fonts.map((f) => document.fonts.load(`20px "${f}"`, 'Ăâểữ')));
}
