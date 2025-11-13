import { describe, it, expect } from 'vitest';
import { Point, Line, Segment } from '../src/geoms';
import { ref } from '../src/expressions';

describe('Geoms', () => {
  describe('Point', () => {
    it('should create point with expressions', () => {
      const x = ref('x');
      const y = ref('y');
      const point = Point({ x, y });

      expect(point.kind).toBe('point');
      expect(point.x).toBe(x);
      expect(point.y).toBe(y);
    });

  });

  describe('Segment', () => {
    it('should create line with expressions', () => {
      const x1 = ref('x1');
      const y1 = ref('y1');
      const x2 = ref('x2');
      const y2 = ref('y2');
      const segment = Segment({ x1, y1, x2, y2 });

      expect(segment.kind).toBe('line');
      expect(segment.x1).toBe(x1);
      expect(segment.y1).toBe(y1);
      expect(segment.x2).toBe(x2);
      expect(segment.y2).toBe(y2);
      expect(segment.constrain).toBeUndefined();
    });

    it('should create line with constraint', () => {
      const segment = Segment({
        x1: ref('x'),
        y1: ref('y1'),
        x2: ref('x'),
        y2: ref('y2'),
        constrain: 'x'
      });

      expect(segment.constrain).toBe('x');
    });
  });
});
