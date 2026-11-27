import type { Effect } from './types';
import type { FxId } from '../../state/project.svelte';
import { createSparkle } from './sparkle';
import { createBokeh } from './bokeh';
import { createPetal } from './petal';
import { createHeart } from './heart';
import { createSnow } from './snow';
import { createSweep } from './sweep';
import { createGlow } from './glow';
import { createVignette } from './vignette';
import { createFade } from './fade';
import { createLeak } from './leak';
import { createTunnel } from './tunnel';
import { createGoldheart } from './goldheart';
import { createFirework } from './firework';
import { createRings } from './rings';
import { createFrame } from './frame';
import { createBorderSimple } from './borderSimple';
import { createBorderNeon } from './borderNeon';
import { createBorderPolaroid } from './borderPolaroid';
import { createBorderFloral } from './borderFloral';
import { createBorderChase } from './borderChase';
import { createBorderTwinkle } from './borderTwinkle';
import { createBorderPulse } from './borderPulse';

export const EFFECT_FACTORY: Record<FxId, () => Effect> = {
  sparkle: createSparkle,
  bokeh: createBokeh,
  petal: createPetal,
  heart: createHeart,
  snow: createSnow,
  sweep: createSweep,
  glow: createGlow,
  vignette: createVignette,
  fade: createFade,
  leak: createLeak,
  tunnel: createTunnel,
  goldheart: createGoldheart,
  firework: createFirework,
  rings: createRings,
  frame: createFrame,
  borderSimple: createBorderSimple,
  borderNeon: createBorderNeon,
  borderPolaroid: createBorderPolaroid,
  borderFloral: createBorderFloral,
  borderChase: createBorderChase,
  borderTwinkle: createBorderTwinkle,
  borderPulse: createBorderPulse,
};

export const EFFECT_ORDER_ADD: FxId[] = [
  'glow',
  'leak',
  'tunnel',
  'goldheart',
  'firework',
  'bokeh',
  'sparkle',
  'sweep',
];

export const EFFECT_ORDER_NORMAL: FxId[] = ['petal', 'heart', 'snow', 'rings'];

export const EFFECT_ORDER_FRAME: FxId[] = [
  'borderPolaroid',
  'borderSimple',
  'borderPulse',
  'borderNeon',
  'borderFloral',
  'borderTwinkle',
  'borderChase',
  'frame',
];

export const EFFECT_LIST: Array<{ id: FxId; label: string }> = [
  { id: 'sparkle', label: 'Lấp lánh' },
  { id: 'bokeh', label: 'Đốm sáng' },
  { id: 'petal', label: 'Cánh hoa rơi' },
  { id: 'heart', label: 'Trái tim bay' },
  { id: 'snow', label: 'Tuyết' },
  { id: 'sweep', label: 'Vệt sáng quét' },
  { id: 'glow', label: 'Ánh sáng nhịp' },
  { id: 'leak', label: 'Vệt sáng màu' },
  { id: 'tunnel', label: 'Đường hầm hạt' },
  { id: 'goldheart', label: 'Trái tim vàng' },
  { id: 'firework', label: 'Pháo hoa' },
  { id: 'rings', label: 'Nhẫn cưới xoay' },
  { id: 'frame', label: 'Khung thiệp' },
  { id: 'borderSimple', label: 'Viền kim loại' },
  { id: 'borderNeon', label: 'Viền neon' },
  { id: 'borderPolaroid', label: 'Viền polaroid' },
  { id: 'borderFloral', label: 'Viền hoa lá' },
  { id: 'borderChase', label: 'Viền chạy quanh' },
  { id: 'borderTwinkle', label: 'Viền đèn nhấp nháy' },
  { id: 'borderPulse', label: 'Viền nhịp thở' },
  { id: 'vignette', label: 'Viền tối' },
  { id: 'fade', label: 'Mờ đầu/cuối' },
];

export type { Effect };
