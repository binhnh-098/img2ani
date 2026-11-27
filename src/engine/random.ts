export interface Particle {
  x: number;
  y: number;
  s: number;
  v: number;
  p: number;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildTable(): Particle[] {
  const rnd = mulberry32(11);
  const table: Particle[] = [];
  for (let i = 0; i < 400; i++) {
    table.push({
      x: rnd(),
      y: rnd(),
      s: rnd(),
      v: rnd(),
      p: rnd() * Math.PI * 2,
    });
  }
  return table;
}

export const P: Particle[] = buildTable();

export function pAt(index: number): Particle {
  return P[((index % 400) + 400) % 400];
}

export function hsh(b: number, k: number): number {
  const v = Math.sin(127.1 * b + 311.7 * k) * 43758.5453;
  return v - Math.floor(v);
}
