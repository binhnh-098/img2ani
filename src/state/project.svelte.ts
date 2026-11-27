import { SvelteSet } from 'svelte/reactivity';
import type { Motion } from '../engine/motion';

export type Aspect = '16:9' | '9:16' | '1:1' | '4:5';
export type FxId =
  | 'sparkle'
  | 'bokeh'
  | 'petal'
  | 'heart'
  | 'snow'
  | 'sweep'
  | 'glow'
  | 'vignette'
  | 'fade'
  | 'leak'
  | 'tunnel'
  | 'goldheart'
  | 'firework'
  | 'rings'
  | 'frame'
  | 'borderSimple'
  | 'borderNeon'
  | 'borderPolaroid'
  | 'borderFloral'
  | 'borderChase'
  | 'borderTwinkle'
  | 'borderPulse';
export type Background = 'sample' | 'night' | 'velvet' | 'blush' | 'ivory';
export type FontId = 'Great Vibes' | 'Dancing Script' | 'Playfair Display' | 'Be Vietnam Pro';

export interface ImageItem {
  id: string;
  url: string;
  bitmap: ImageBitmap;
  name: string;
}

export interface AudioInfo {
  file: File;
  name: string;
}

export interface VideoBgInfo {
  file: File;
  url: string;
  name: string;
}

export const ASPECT_SIZES: Record<Aspect, Record<720 | 1080, [number, number]>> = {
  '16:9': { 720: [1280, 720], 1080: [1920, 1080] },
  '9:16': { 720: [720, 1280], 1080: [1080, 1920] },
  '1:1': { 720: [720, 720], 1080: [1080, 1080] },
  '4:5': { 720: [720, 900], 1080: [1080, 1350] },
};

export type RunMode = 'idle' | 'playing' | 'paused' | 'exporting';

export interface ExportResult {
  blob: Blob;
  url: string;
  mime: string;
  sizeBytes: number;
}

function defaultState() {
  return {
    images: [] as ImageItem[],
    background: 'sample' as Background,
    aspect: '16:9' as Aspect,
    resolution: 720 as 720 | 1080,
    motion: 'auto' as Motion,
    fit: 'cover' as 'cover' | 'contain',
    durationPerImage: 5,
    motionStrength: 15,
    effects: new SvelteSet<FxId>(['sparkle', 'bokeh', 'petal', 'sweep', 'glow', 'vignette', 'fade']),
    effectDensity: 100,
    title: 'Minh Anh & Quốc Huy',
    subtitle: 'Lễ thành hôn · 20.12.2026',
    font: 'Great Vibes' as FontId,
    textPosition: 'bottom' as 'top' | 'center' | 'bottom',
    textColor: '#fff6e0',
    audio: null as AudioInfo | null,
    audioVolume: 1,
    videoBg: null as VideoBgInfo | null,
  };
}

export function createProjectStore() {
  const state = $state(defaultState());

  const run = $state({
    mode: 'idle' as RunMode,
    currentTime: 0,
    exportProgress: 0,
    result: null as ExportResult | null,
  });

  function canvasSize(): [number, number] {
    return ASPECT_SIZES[state.aspect][state.resolution];
  }

  function totalDuration(): number {
    const n = state.images.length > 0 ? state.images.length : 1;
    return n * state.durationPerImage;
  }

  function addImages(items: ImageItem[]) {
    state.images.push(...items);
  }

  function removeImage(id: string) {
    const idx = state.images.findIndex((i) => i.id === id);
    if (idx === -1) return;
    URL.revokeObjectURL(state.images[idx].url);
    state.images.splice(idx, 1);
  }

  function moveImageUp(id: string) {
    const idx = state.images.findIndex((i) => i.id === id);
    if (idx <= 0) return;
    const [item] = state.images.splice(idx, 1);
    state.images.splice(idx - 1, 0, item);
  }

  function reorder(fromId: string, toIndex: number) {
    const from = state.images.findIndex((i) => i.id === fromId);
    if (from === -1) return;
    const [item] = state.images.splice(from, 1);
    state.images.splice(toIndex, 0, item);
  }

  function toggleEffect(id: FxId) {
    if (state.effects.has(id)) state.effects.delete(id);
    else state.effects.add(id);
  }

  function setVideoBg(file: File | null) {
    if (state.videoBg) URL.revokeObjectURL(state.videoBg.url);
    state.videoBg = file ? { file, url: URL.createObjectURL(file), name: file.name } : null;
  }

  return {
    state,
    run,
    canvasSize,
    totalDuration,
    addImages,
    removeImage,
    moveImageUp,
    reorder,
    toggleEffect,
    setVideoBg,
  };
}

export type ProjectStore = ReturnType<typeof createProjectStore>;
