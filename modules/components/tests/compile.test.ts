import { describe, it, expect } from 'vitest';
import { compileComponentSchema } from '../src/compile';
import { rectSchema } from '../src/schemas';
import { evaluate } from '../src/expressions';

describe('Compile', () => {
  describe('compileComponentSchema', () => {
    it('should compile rectSchema to JSON', () => {
      const compiled = compileComponentSchema(rectSchema);

      expect(compiled.kind).toBe('component');
      expect(compiled.name).toBe('rect');
      expect(compiled.state).toBeDefined();
      expect(compiled.anchors).toBeDefined();
    });

    it('should compile state to expressions', () => {
      const compiled = compileComponentSchema(rectSchema);

      expect(compiled.state.x1).toEqual({ type: 'ref', name: 'x1' });
      expect(compiled.state.y1).toEqual({ type: 'ref', name: 'y1' });
      expect(compiled.state.x2).toEqual({ type: 'ref', name: 'x2' });
      expect(compiled.state.y2).toEqual({ type: 'ref', name: 'y2' });
    });

    it('should compile scalar anchors', () => {
      const compiled = compileComponentSchema(rectSchema);

      expect(compiled.anchors.width).toBeDefined();
      const width = compiled.anchors.width;
      if (typeof width === 'object' && 'type' in width) {
        expect(width.type).toBe('op');
      }
    });

    it('should compile point geoms', () => {
      const compiled = compileComponentSchema(rectSchema);

      const center = compiled.anchors.center;
      expect(center).toBeDefined();
      if (typeof center === 'object' && 'kind' in center) {
        expect(center.kind).toBe('point');
        expect(center.x).toBeDefined();
        expect(center.y).toBeDefined();
        expect(center.role).toBe('rectCenter');
      }
    });

    it('should compile line geoms', () => {
      const compiled = compileComponentSchema(rectSchema);

      const sides = compiled.anchors.sides;
      if (sides && typeof sides === 'object' && !('kind' in sides)) {
        const right = sides.right;
        if (typeof right === 'object' && 'kind' in right) {
          expect(right.kind).toBe('line');
          expect(right.x1).toBeDefined();
          expect(right.y1).toBeDefined();
          expect(right.x2).toBeDefined();
          expect(right.y2).toBeDefined();
          expect(right.constrain).toBe('x');
          expect(right.role).toBe('rectSide:right');
        }
      }
    });

    it('should compile nested anchor groups', () => {
      const compiled = compileComponentSchema(rectSchema);

      const corners = compiled.anchors.corners;
      expect(corners).toBeDefined();
      if (corners && typeof corners === 'object' && !('kind' in corners)) {
        const topLeft = corners.topLeft;
        if (typeof topLeft === 'object' && 'kind' in topLeft) {
          expect(topLeft.kind).toBe('point');
          expect(topLeft.role).toBe('rectCorner:topLeft');
        }
      }
    });

    it('should produce JSON-serializable output', () => {
      const compiled = compileComponentSchema(rectSchema);
      const json = JSON.stringify(compiled);
      const parsed = JSON.parse(json);

      expect(parsed.kind).toBe('component');
      expect(parsed.name).toBe('rect');
    });

    it('should preserve expression semantics after compilation', () => {
      const compiled = compileComponentSchema(rectSchema);

      const width = compiled.anchors.width;
      if (typeof width === 'object' && 'type' in width) {
        const result = evaluate(width, { x1: 10, y1: 20, x2: 50, y2: 80 });
        expect(result).toBe(40);
      }
    });
  });
});
