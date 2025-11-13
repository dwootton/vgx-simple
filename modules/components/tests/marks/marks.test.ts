import { describe, it, expect } from 'vitest';
import { Circle, Rect, Line, Text } from '../../src/marks';
import { ref, lit } from '../../src/expressions';

describe('Marks', () => {
  describe('Circle', () => {
    it('should create circle mark with basic properties', () => {
      const cx = ref('cx');
      const cy = ref('cy');
      const r = ref('r');
      const circle = Circle({ cx, cy, r });

      expect(circle.kind).toBe('circle');
      expect(circle.cx).toBe(cx);
      expect(circle.cy).toBe(cy);
      expect(circle.r).toBe(r);
    });

    it('should create circle mark with styling', () => {
      const circle = Circle({
        cx: ref('cx'),
        cy: ref('cy'),
        r: lit(10),
        fill: 'red',
        stroke: 'blue',
        strokeWidth: 2,
        opacity: 0.5,
      });

      expect(circle.fill).toBe('red');
      expect(circle.stroke).toBe('blue');
      expect(circle.strokeWidth).toBe(2);
      expect(circle.opacity).toBe(0.5);
    });
  });

  describe('Rect', () => {
    it('should create rect mark with basic properties', () => {
      const x = ref('x');
      const y = ref('y');
      const width = ref('width');
      const height = ref('height');
      const rect = Rect({ x, y, width, height });

      expect(rect.kind).toBe('rect');
      expect(rect.x).toBe(x);
      expect(rect.y).toBe(y);
      expect(rect.width).toBe(width);
      expect(rect.height).toBe(height);
    });

    it('should create rect mark with rounded corners', () => {
      const rect = Rect({
        x: ref('x'),
        y: ref('y'),
        width: ref('width'),
        height: ref('height'),
        rx: 5,
        ry: 5,
      });

      expect(rect.rx).toBe(5);
      expect(rect.ry).toBe(5);
    });
  });

  describe('Line', () => {
    it('should create line mark with basic properties', () => {
      const x1 = ref('x1');
      const y1 = ref('y1');
      const x2 = ref('x2');
      const y2 = ref('y2');
      const line = Line({ x1, y1, x2, y2 });

      expect(line.kind).toBe('line');
      expect(line.x1).toBe(x1);
      expect(line.y1).toBe(y1);
      expect(line.x2).toBe(x2);
      expect(line.y2).toBe(y2);
    });

    it('should create line mark with styling', () => {
      const line = Line({
        x1: ref('x1'),
        y1: ref('y1'),
        x2: ref('x2'),
        y2: ref('y2'),
        stroke: 'black',
        strokeWidth: 2,
        strokeDasharray: '5,5',
      });

      expect(line.stroke).toBe('black');
      expect(line.strokeWidth).toBe(2);
      expect(line.strokeDasharray).toBe('5,5');
    });
  });

  describe('Text', () => {
    it('should create text mark with basic properties', () => {
      const x = ref('x');
      const y = ref('y');
      const text = Text({ x, y, content: 'Hello' });

      expect(text.kind).toBe('text');
      expect(text.x).toBe(x);
      expect(text.y).toBe(y);
      expect(text.content).toBe('Hello');
    });

    it('should create text mark with styling', () => {
      const text = Text({
        x: ref('x'),
        y: ref('y'),
        content: 'Styled Text',
        fill: 'blue',
        fontSize: 16,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        textAnchor: 'middle',
      });

      expect(text.fill).toBe('blue');
      expect(text.fontSize).toBe(16);
      expect(text.fontFamily).toBe('Arial');
      expect(text.fontWeight).toBe('bold');
      expect(text.textAnchor).toBe('middle');
    });

    it('should support dynamic content with Expr', () => {
      const content = ref('label');
      const text = Text({
        x: ref('x'),
        y: ref('y'),
        content,
      });

      expect(text.content).toBe(content);
    });
  });
});
