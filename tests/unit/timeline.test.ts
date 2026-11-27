import { describe, it, expect } from 'vitest';
import { timeline } from '../../src/engine/timeline';

describe('timeline', () => {
  it('clamps negative t to 0', () => {
    const r = timeline(-1, 3, 5);
    expect(r.index).toBe(0);
    expect(r.progress).toBe(0);
  });

  it('computes index and progress mid-segment', () => {
    const r = timeline(7, 3, 5);
    expect(r.index).toBe(1);
    expect(r.progress).toBeCloseTo(2 / 5);
    expect(r.next).toBeNull();
  });

  it('enters crossfade window near segment end', () => {
    const r = timeline(4.5, 3, 5);
    expect(r.index).toBe(0);
    expect(r.next).not.toBeNull();
    expect(r.next!.index).toBe(1);
    expect(r.next!.progress).toBe(0);
  });

  it('does not crossfade on the last segment', () => {
    const r = timeline(14.9, 3, 5);
    expect(r.index).toBe(2);
    expect(r.next).toBeNull();
  });

  it('clamps t beyond total duration', () => {
    const r = timeline(999, 3, 5);
    expect(r.index).toBe(2);
    expect(r.progress).toBe(1);
  });
});
