import { describe, it, expect } from 'vitest';
import { makeStateRefs, rectSchema } from '../src/schemas';
import { evaluate } from '../src/expressions';

describe('Components', () => {
  describe('makeStateRefs', () => {
    it('should create state refs from names', () => {
      const state = makeStateRefs(['x', 'y', 'z']);

      expect(state.x.expr).toEqual({ type: 'ref', name: 'x' });
      expect(state.y.expr).toEqual({ type: 'ref', name: 'y' });
      expect(state.z.expr).toEqual({ type: 'ref', name: 'z' });
    });
  });

  describe('rectSchema', () => {
    it('should have correct structure', () => {
      expect(rectSchema.kind).toBe('component');
      expect(rectSchema.name).toBe('rect');
      expect(Object.keys(rectSchema.state)).toEqual(['x1', 'y1', 'x2', 'y2']);
    });

    it('should have width anchor', () => {
      const width = rectSchema.anchors.width;
      expect(width).toBeDefined();
    });

    it('should compute width correctly', () => {
      const width = rectSchema.anchors.width;
      if (width && typeof width === 'object' && 'expr' in width) {
        const result = evaluate(width.expr, { x1: 10, y1: 20, x2: 50, y2: 80 });
        expect(result).toBe(40);
      }
    });

    it('should compute height correctly', () => {
      const height = rectSchema.anchors.height;
      if (height && typeof height === 'object' && 'expr' in height) {
        const result = evaluate(height.expr, { x1: 10, y1: 20, x2: 50, y2: 80 });
        expect(result).toBe(60);
      }
    });

    it('should have center point', () => {
      const center = rectSchema.anchors.center;
      expect(center).toBeDefined();
      if (center && typeof center === 'object' && 'kind' in center) {
        expect(center.kind).toBe('point');
        expect(center.role).toBe('rectCenter');
      }
    });

    it('should compute center correctly', () => {
      const center = rectSchema.anchors.center;
      if (center && typeof center === 'object' && 'kind' in center && center.kind === 'point') {
        const cx = evaluate(center.x.expr, { x1: 10, y1: 20, x2: 50, y2: 80 });
        const cy = evaluate(center.y.expr, { x1: 10, y1: 20, x2: 50, y2: 80 });
        expect(cx).toBe(30);
        expect(cy).toBe(50);
      }
    });

    it('should have corners group', () => {
      const corners = rectSchema.anchors.corners;
      expect(corners).toBeDefined();
      if (corners && typeof corners === 'object' && !('kind' in corners)) {
        expect('topLeft' in corners).toBe(true);
        expect('topRight' in corners).toBe(true);
        expect('bottomLeft' in corners).toBe(true);
        expect('bottomRight' in corners).toBe(true);
      }
    });

    it('should have sides group', () => {
      const sides = rectSchema.anchors.sides;
      expect(sides).toBeDefined();
      if (sides && typeof sides === 'object' && !('kind' in sides)) {
        expect('right' in sides).toBe(true);
        expect('top' in sides).toBe(true);
        expect('bottom' in sides).toBe(true);
      }
    });
  });
});
