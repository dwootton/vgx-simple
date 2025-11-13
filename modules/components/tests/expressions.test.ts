import { describe, it, expect } from 'vitest';
import { ref, lit, exprToString, evaluate, extractRefs } from '../src/expressions';

describe('Expressions', () => {
  describe('ref and lit', () => {
    it('should create reference expressions', () => {
      const x = ref('x');
      expect(x.expr).toEqual({ type: 'ref', name: 'x' });
    });

    it('should create literal expressions', () => {
      const five = lit(5);
      expect(five.expr).toEqual({ type: 'literal', value: 5 });
    });
  });

  describe('fluent operations', () => {
    it('should add expressions', () => {
      const x = ref('x');
      const result = x.add(5);
      expect(result.expr).toEqual({
        type: 'op',
        op: '+',
        left: { type: 'ref', name: 'x' },
        right: { type: 'literal', value: 5 }
      });
    });

    it('should subtract expressions', () => {
      const x = ref('x');
      const y = ref('y');
      const result = x.subtract(y);
      expect(result.expr).toEqual({
        type: 'op',
        op: '-',
        left: { type: 'ref', name: 'x' },
        right: { type: 'ref', name: 'y' }
      });
    });

    it('should multiply expressions', () => {
      const x = ref('x');
      const result = x.multiply(2);
      expect(result.expr).toEqual({
        type: 'op',
        op: '*',
        left: { type: 'ref', name: 'x' },
        right: { type: 'literal', value: 2 }
      });
    });

    it('should divide expressions', () => {
      const x = ref('x');
      const result = x.divide(3);
      expect(result.expr).toEqual({
        type: 'op',
        op: '/',
        left: { type: 'ref', name: 'x' },
        right: { type: 'literal', value: 3 }
      });
    });

    it('should chain operations', () => {
      const x = ref('x');
      const y = ref('y');
      const result = x.add(y).divide(2);
      expect(exprToString(result.expr)).toBe('((x + y) / 2)');
    });
  });

  describe('exprToString', () => {
    it('should stringify references', () => {
      expect(exprToString({ type: 'ref', name: 'foo' })).toBe('foo');
    });

    it('should stringify literals', () => {
      expect(exprToString({ type: 'literal', value: 42 })).toBe('42');
    });

    it('should stringify operations', () => {
      const expr = ref('x').add(ref('y')).expr;
      expect(exprToString(expr)).toBe('(x + y)');
    });
  });

  describe('extractRefs', () => {
    it('should extract single ref', () => {
      const expr = ref('x').expr;
      expect(extractRefs(expr)).toEqual(new Set(['x']));
    });

    it('should extract multiple refs', () => {
      const expr = ref('x').add(ref('y')).multiply(ref('z')).expr;
      expect(extractRefs(expr)).toEqual(new Set(['x', 'y', 'z']));
    });

    it('should not extract from literals', () => {
      const expr = lit(5).add(10).expr;
      expect(extractRefs(expr)).toEqual(new Set());
    });
  });

  describe('evaluate', () => {
    it('should evaluate references', () => {
      const expr = ref('x').expr;
      expect(evaluate(expr, { x: 10 })).toBe(10);
    });

    it('should evaluate literals', () => {
      const expr = lit(42).expr;
      expect(evaluate(expr, {})).toBe(42);
    });

    it('should evaluate addition', () => {
      const expr = ref('x').add(ref('y')).expr;
      expect(evaluate(expr, { x: 10, y: 5 })).toBe(15);
    });

    it('should evaluate subtraction', () => {
      const expr = ref('x').subtract(ref('y')).expr;
      expect(evaluate(expr, { x: 10, y: 3 })).toBe(7);
    });

    it('should evaluate multiplication', () => {
      const expr = ref('x').multiply(3).expr;
      expect(evaluate(expr, { x: 4 })).toBe(12);
    });

    it('should evaluate division', () => {
      const expr = ref('x').divide(2).expr;
      expect(evaluate(expr, { x: 10 })).toBe(5);
    });

    it('should evaluate complex expressions', () => {
      const expr = ref('x').add(ref('y')).divide(2).expr;
      expect(evaluate(expr, { x: 10, y: 6 })).toBe(8);
    });

    it('should throw on missing ref', () => {
      const expr = ref('x').expr;
      expect(() => evaluate(expr, {})).toThrow("No value for 'x'");
    });
  });
});
