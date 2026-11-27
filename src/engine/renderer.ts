import { Application, Container, Sprite, Texture, BlurFilter } from 'pixi.js';
import { AdvancedBloomFilter } from 'pixi-filters';
import { timeline } from './timeline';
import { motion, coverPlacement, containPlacement } from './motion';
import { makeSampleImage } from './sample';
import { makeBg } from './backgrounds';
import {
  EFFECT_FACTORY,
  EFFECT_ORDER_ADD,
  EFFECT_ORDER_NORMAL,
  EFFECT_ORDER_FRAME,
} from './effects/index';
import { createVignette } from './effects/vignette';
import { createFade } from './effects/fade';
import { TextLayer } from './text';
import type { Effect, RenderCtx } from './effects/types';
import type { ProjectStore } from '../state/project.svelte';

export class Renderer {
  app: Application;
  private imageLayer = new Container();
  private addLayer = new Container();
  private normalLayer = new Container();
  private vignetteLayer = new Container();
  private frameLayer = new Container();
  private fadeLayer = new Container();
  private textLayer!: TextLayer;

  private sprites: Sprite[] = [];
  private activeEffects = new Map<string, Effect>();
  private vignetteFx = createVignette();
  private fadeFx = createFade();

  private sampleTexture: Texture | null = null;
  private bgTextureCache = new Map<string, Texture>();

  private videoEl: HTMLVideoElement | null = null;
  private videoTexture: Texture | null = null;
  private videoFile: File | null = null;

  constructor(
    private store: ProjectStore,
    private container: HTMLElement,
  ) {
    this.app = new Application();
    this.addLayer.pivot.set(0);
    this.normalLayer.pivot.set(0);
  }

  async init() {
    const [W, H] = this.store.canvasSize();
    await this.app.init({
      width: W,
      height: H,
      backgroundColor: 0x000000,
      preserveDrawingBuffer: true,
      antialias: true,
    });
    this.container.appendChild(this.app.canvas as HTMLCanvasElement);

    this.addLayer.blendMode = 'add';
    this.addLayer.filters = [
      new AdvancedBloomFilter({ threshold: 0.25, bloomScale: 0.9, brightness: 1, blur: 4, quality: 4 }),
    ];
    this.app.stage.addChild(this.imageLayer);
    this.app.stage.addChild(this.addLayer);
    this.app.stage.addChild(this.normalLayer);
    this.app.stage.addChild(this.vignetteLayer);
    this.app.stage.addChild(this.frameLayer);
    this.textLayer = new TextLayer(this.app.stage);
    this.app.stage.addChild(this.fadeLayer);

    this.vignetteFx.init(this.app, this.vignetteLayer, this.ctx());
    this.fadeFx.init(this.app, this.fadeLayer, this.ctx());
  }

  private ctx(): RenderCtx {
    const [W, H] = this.store.canvasSize();
    const u = Math.min(W, H) / 720;
    return { W, H, u, T: this.store.totalDuration(), density: this.store.state.effectDensity };
  }

  private destroyed = false;

  resize() {
    if (this.destroyed || !this.app.renderer) return;
    const [W, H] = this.store.canvasSize();
    this.app.renderer.resize(W, H);
  }

  private syncEffects() {
    const wanted = this.store.state.effects;
    for (const id of wanted) {
      if (!this.activeEffects.has(id) && EFFECT_FACTORY[id]) {
        const fx = EFFECT_FACTORY[id]();
        const parent = EFFECT_ORDER_ADD.includes(id)
          ? this.addLayer
          : EFFECT_ORDER_NORMAL.includes(id)
            ? this.normalLayer
            : EFFECT_ORDER_FRAME.includes(id)
              ? this.frameLayer
              : null;
        if (parent) {
          fx.init(this.app, parent, this.ctx());
          this.activeEffects.set(id, fx);
        }
      }
    }
    for (const [id, fx] of this.activeEffects) {
      if (!wanted.has(id as never)) {
        fx.destroy();
        this.activeEffects.delete(id);
      }
    }
  }

  private ensureVideoBg(): void {
    const info = this.store.state.videoBg;
    if (!info) return;
    if (this.videoEl && this.videoFile === info.file) return;

    this.videoEl?.pause();
    this.videoFile = info.file;
    const el = document.createElement('video');
    el.src = info.url;
    el.loop = true;
    el.muted = true;
    el.playsInline = true;
    el.preload = 'auto';
    this.videoEl = el;
    this.videoTexture = Texture.from(el);
  }

  private syncVideoBg(t: number): void {
    const el = this.videoEl;
    if (!el || !this.store.state.videoBg) return;
    const mode = this.store.run.mode;

    if (mode === 'idle') return;

    if (el.duration && isFinite(el.duration) && el.duration > 0) {
      const target = t % el.duration;
      if (Math.abs(el.currentTime - target) > 0.25) {
        el.currentTime = target;
      }
    }

    if (mode === 'paused') {
      el.pause();
    } else if (el.paused) {
      void el.play().catch(() => {});
    }
  }

  private getImageTexture(index: number): { texture: Texture; iw: number; ih: number } | null {
    const images = this.store.state.images;
    if (images.length > 0) {
      const item = images[index];
      if (!item) return null;
      return { texture: Texture.from(item.bitmap), iw: item.bitmap.width, ih: item.bitmap.height };
    }

    if (this.store.state.videoBg) {
      this.ensureVideoBg();
      const el = this.videoEl;
      if (el && this.videoTexture && el.videoWidth > 0) {
        return { texture: this.videoTexture, iw: el.videoWidth, ih: el.videoHeight };
      }
    }

    const bg = this.store.state.background;
    if (bg === 'sample') {
      if (!this.sampleTexture) {
        this.sampleTexture = Texture.from(makeSampleImage());
      }
      const src = this.sampleTexture.source;
      return { texture: this.sampleTexture, iw: src.width, ih: src.height };
    }
    let tex = this.bgTextureCache.get(bg);
    if (!tex) {
      tex = Texture.from(makeBg(bg));
      this.bgTextureCache.set(bg, tex);
    }
    return { texture: tex, iw: tex.source.width, ih: tex.source.height };
  }

  private placeSprite(
    sprite: Sprite,
    texInfo: { iw: number; ih: number },
    progress: number,
    index: number,
  ) {
    const s = this.store.state;
    const ctx = this.ctx();
    const amt = s.motionStrength / 100;
    const { z, dx, dy } = motion(s.motion, index, progress, amt);

    if (s.fit === 'cover') {
      const { w, h, x, y } = coverPlacement(ctx.W, ctx.H, texInfo.iw, texInfo.ih, z, dx, dy);
      sprite.width = w;
      sprite.height = h;
      sprite.position.set(x, y);
      sprite.filters = [];
    } else {
      const placement = containPlacement(ctx.W, ctx.H, texInfo.iw, texInfo.ih, z, dx, dy, amt);
      sprite.width = placement.main.w;
      sprite.height = placement.main.h;
      sprite.position.set(placement.main.x, placement.main.y);
      sprite.filters = [];
    }
  }

  private ensureSprite(i: number): Sprite {
    if (!this.sprites[i]) {
      const sp = new Sprite();
      this.sprites[i] = sp;
      this.imageLayer.addChild(sp);
    }
    return this.sprites[i];
  }

  renderFrame(t: number) {
    if (this.destroyed) return;
    const s = this.store.state;
    const n = s.images.length > 0 ? s.images.length : 1;
    const d = s.durationPerImage;
    const tl = timeline(Math.max(0, t), n, d);
    const ctx = this.ctx();

    this.syncEffects();

    if (!s.videoBg && this.videoEl) {
      this.videoEl.pause();
      this.videoTexture?.destroy(true);
      this.videoEl = null;
      this.videoTexture = null;
      this.videoFile = null;
    }
    this.syncVideoBg(t);

    for (const sp of this.sprites) sp.visible = false;

    // background for contain mode
    if (s.fit === 'contain') {
      const texInfo = this.getImageTexture(tl.index);
      if (texInfo) {
        const bgSprite = this.ensureSprite(100 + tl.index);
        bgSprite.texture = texInfo.texture;
        bgSprite.visible = true;
        const amt = s.motionStrength / 100;
        const { z, dx, dy } = motion(s.motion, tl.index, tl.progress, amt);
        const placement = containPlacement(ctx.W, ctx.H, texInfo.iw, texInfo.ih, z, dx, dy, amt);
        bgSprite.width = placement.bg.w;
        bgSprite.height = placement.bg.h;
        bgSprite.position.set(placement.bg.x, placement.bg.y);
        bgSprite.filters = [new BlurFilter({ strength: 30 * ctx.u })];
        bgSprite.tint = 0xb3b3b3;
        bgSprite.alpha = 1;
      }
    }

    const mainInfo = this.getImageTexture(tl.index);
    if (mainInfo) {
      const main = this.ensureSprite(tl.index);
      main.texture = mainInfo.texture;
      main.visible = true;
      main.alpha = 1;
      this.placeSprite(main, mainInfo, tl.progress, tl.index);
    }

    if (tl.next) {
      const nextInfo = this.getImageTexture(tl.next.index);
      if (nextInfo) {
        const nextSprite = this.ensureSprite(tl.next.index);
        nextSprite.texture = nextInfo.texture;
        nextSprite.visible = true;
        nextSprite.alpha = tl.next.alpha;
        this.placeSprite(nextSprite, nextInfo, tl.next.progress, tl.next.index);
      }
    }

    for (const fx of this.activeEffects.values()) {
      fx.update(t, ctx);
    }

    this.vignetteFx.update(t, ctx);
    if (s.effects.has('vignette')) {
      this.vignetteLayer.visible = true;
    } else {
      this.vignetteLayer.visible = false;
    }

    this.textLayer.update(
      t,
      {
        title: s.title,
        subtitle: s.subtitle,
        font: s.font,
        position: s.textPosition,
        color: s.textColor,
      },
      ctx,
    );

    this.fadeFx.update(t, ctx);
    this.fadeLayer.visible = s.effects.has('fade');
  }

  destroy() {
    this.destroyed = true;
    for (const fx of this.activeEffects.values()) fx.destroy();
    this.vignetteFx.destroy();
    this.fadeFx.destroy();
    this.textLayer.destroy();
    this.videoEl?.pause();
    this.videoTexture?.destroy(true);
    this.app.destroy(true, { children: true, texture: false });
  }
}
