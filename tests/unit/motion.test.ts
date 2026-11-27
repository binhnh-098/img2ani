import { describe, it, expect } from 'vitest';
import { motion, coverPlacement } from '../../src/engine/motion';

describe('motion', () => {
  it('zooms in over progress for "in"', () => {
    const start = motion('in', 0, 0, 0.15);
    const end = motion('in', 0, 1, 0.15);
    expect(start.z).toBeCloseTo(1);
    expect(end.z).toBeCloseTo(1.15);
  });

  it('zooms out over progress for "out"', () => {
    const start = motion('out', 0, 0, 0.15);
    const end = motion('out', 0, 1, 0.15);
    expect(start.z).toBeCloseTo(1.15);
    expect(end.z).toBeCloseTo(1);
  });

  it('auto cycles through MOVES by index', () => {
    const a = motion('auto', 0, 0.5, 0.15);
    const b = motion('in', 0, 0.5, 0.15);
    expect(a).toEqual(b);
  });

  it('is deterministic for same inputs', () => {
    const a = motion('left', 2, 0.37, 0.2);
    const b = motion('left', 2, 0.37, 0.2);
    expect(a).toEqual(b);
  });

  it('cover placement never exposes edges (w/h >= W/H)', () => {
    const { w, h } = coverPlacement(1280, 720, 800, 600, 1.15, 0.5, -0.5);
    expect(w).toBeGreaterThanOrEqual(1280);
    expect(h).toBeGreaterThanOrEqual(720);
  });
});
