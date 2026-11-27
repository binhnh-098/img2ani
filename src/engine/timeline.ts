import { clamp } from './easing';

export interface NextSegment {
  index: number;
  alpha: number;
  progress: number;
}

export interface TimelineResult {
  index: number;
  progress: number;
  next: NextSegment | null;
}

export function timeline(t: number, n: number, d: number): TimelineResult {
  t = clamp(t, 0, n * d);
  const TR = Math.min(1, d * 0.25);
  const i = Math.min(n - 1, Math.floor(t / d));
  const local = t - i * d;
  const next: NextSegment | null =
    i < n - 1 && local > d - TR
      ? { index: i + 1, alpha: (local - (d - TR)) / TR, progress: 0 }
      : null;
  return { index: i, progress: local / d, next };
}
