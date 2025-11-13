import { describe, it, expect } from 'vitest';
import { circleSchema } from '../../src/schemas';
import { evaluate } from '../../src/expressions';

describe('circleSchema', () => {
  it('should have correct structure', () => {
    expect(circleSchema.kind).toBe('component');
    expect(circleSchema.name).toBe('circle');
    expect(Object.keys(circleSchema.state)).toEqual(['cx', 'cy', 'r']);
  });

  it('should have center anchor', () => {
    const center = circleSchema.anchors.center;
    expect(center).toBeDefined();
    if (center && typeof center === 'object' && 'kind' in center) {
      expect(center.kind).toBe('point');
    }
  });

  it('should compute center correctly', () => {
    const center = circleSchema.anchors.center;
    if (center && typeof center === 'object' && 'kind' in center && center.kind === 'point') {
      const cx = evaluate(center.x.expr, { cx: 50, cy: 60, r: 20 });
      const cy = evaluate(center.y.expr, { cx: 50, cy: 60, r: 20 });
      expect(cx).toBe(50);
      expect(cy).toBe(60);
    }
  });

  it('should have radius anchor', () => {
    const radius = circleSchema.anchors.radius;
    expect(radius).toBeDefined();
  });

  it('should compute radius correctly', () => {
    const radius = circleSchema.anchors.radius;
    if (radius && typeof radius === 'object' && 'expr' in radius) {
      const result = evaluate(radius.expr, { cx: 50, cy: 60, r: 20 });
      expect(result).toBe(20);
    }
  });

  it('should compute diameter correctly', () => {
    const diameter = circleSchema.anchors.diameter;
    if (diameter && typeof diameter === 'object' && 'expr' in diameter) {
      const result = evaluate(diameter.expr, { cx: 50, cy: 60, r: 20 });
      expect(result).toBe(40);
    }
  });

  it('should have cardinal point anchors', () => {
    expect(circleSchema.anchors.top).toBeDefined();
    expect(circleSchema.anchors.bottom).toBeDefined();
    expect(circleSchema.anchors.left).toBeDefined();
    expect(circleSchema.anchors.right).toBeDefined();
  });

  it('should compute top point correctly', () => {
    const top = circleSchema.anchors.top;
    if (top && typeof top === 'object' && 'kind' in top && top.kind === 'point') {
      const x = evaluate(top.x.expr, { cx: 50, cy: 60, r: 20 });
      const y = evaluate(top.y.expr, { cx: 50, cy: 60, r: 20 });
      expect(x).toBe(50);
      expect(y).toBe(40);
    }
  });

  it('should compute bottom point correctly', () => {
    const bottom = circleSchema.anchors.bottom;
    if (bottom && typeof bottom === 'object' && 'kind' in bottom && bottom.kind === 'point') {
      const x = evaluate(bottom.x.expr, { cx: 50, cy: 60, r: 20 });
      const y = evaluate(bottom.y.expr, { cx: 50, cy: 60, r: 20 });
      expect(x).toBe(50);
      expect(y).toBe(80);
    }
  });

  it('should compute left point correctly', () => {
    const left = circleSchema.anchors.left;
    if (left && typeof left === 'object' && 'kind' in left && left.kind === 'point') {
      const x = evaluate(left.x.expr, { cx: 50, cy: 60, r: 20 });
      const y = evaluate(left.y.expr, { cx: 50, cy: 60, r: 20 });
      expect(x).toBe(30);
      expect(y).toBe(60);
    }
  });

  it('should compute right point correctly', () => {
    const right = circleSchema.anchors.right;
    if (right && typeof right === 'object' && 'kind' in right && right.kind === 'point') {
      const x = evaluate(right.x.expr, { cx: 50, cy: 60, r: 20 });
      const y = evaluate(right.y.expr, { cx: 50, cy: 60, r: 20 });
      expect(x).toBe(70);
      expect(y).toBe(60);
    }
  });
});
