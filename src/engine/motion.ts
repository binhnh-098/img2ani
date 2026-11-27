import { clamp, easeInOutSine } from './easing';

export type Motion = 'auto' | 'in' | 'out' | 'left' | 'right' | 'up' | 'down' | 'none';

export const MOVES = ['in', 'left', 'out', 'right', 'up'] as const;

export interface MotionResult {
  z: number;
  dx: number;
  dy: number;
}

export function motion(m: Motion, i: number, p: number, amt: number): MotionResult {
  if (m === 'auto') m = MOVES[i % MOVES.length];
  const e = easeInOutSine(clamp(p, 0, 1));
  let z = 1;
  let dx = 0;
  let dy = 0;
  if (m === 'in') {
    z = 1 + amt * e;
  } else if (m === 'out') {
    z = 1 + amt * (1 - e);
  } else if (m !== 'none') {
    z = 1 + amt;
    if (m === 'left') dx = 0.5 - e;
    if (m === 'right') dx = e - 0.5;
    if (m === 'up') dy = 0.5 - e;
    if (m === 'down') dy = e - 0.5;
  }
  return { z, dx, dy };
}

export interface CoverPlacement {
  w: number;
  h: number;
  x: number;
  y: number;
}

export function coverPlacement(
  W: number,
  H: number,
  iw: number,
  ih: number,
  z: number,
  dx: number,
  dy: number,
): CoverPlacement {
  const s = Math.max(W / iw, H / ih) * z;
  const w = iw * s;
  const h = ih * s;
  const x = (W - w) / 2 + dx * (w - W);
  const y = (H - h) / 2 + dy * (h - H);
  return { w, h, x, y };
}

export interface ContainPlacement {
  bg: { w: number; h: number; x: number; y: number };
  main: { w: number; h: number; x: number; y: number };
}

export function containPlacement(
  W: number,
  H: number,
  iw: number,
  ih: number,
  z: number,
  dx: number,
  dy: number,
  amt: number,
): ContainPlacement {
  const bgS = Math.max(W / iw, H / ih) * 1.1;
  const bgW = iw * bgS;
  const bgH = ih * bgS;
  const s = Math.min(W / iw, H / ih) * 0.94 * z;
  const w = iw * s;
  const h = ih * s;
  const x = (W - w) / 2 + dx * W * amt * 0.6;
  const y = (H - h) / 2 + dy * H * amt * 0.6;
  return {
    bg: { w: bgW, h: bgH, x: (W - bgW) / 2, y: (H - bgH) / 2 },
    main: { w, h, x, y },
  };
}
