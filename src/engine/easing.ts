export function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

export function easeInOutSine(p: number): number {
  return 0.5 - 0.5 * Math.cos(Math.PI * clamp(p, 0, 1));
}

export function mod(a: number, b: number): number {
  return ((a % b) + b) % b;
}
