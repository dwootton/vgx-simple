import { describe, it, expect } from 'vitest';
import { vgx } from '../src/api';

describe('VGX DSL API', () => {
  describe('vgx.rect', () => {
    it('should create a rect instance', () => {
      const rect = vgx.rect();

      expect(rect.kind).toBe('instance');
      expect(rect.id).toMatch(/^rect_\d+$/);
      expect(rect.component.name).toBe('rect');
    });

    it('should accept custom id', () => {
      const rect = vgx.rect({ id: 'myRect' });

      expect(rect.id).toBe('myRect');
    });

    it('should accept state overrides', () => {
      const rect = vgx.rect({
        state: { x1: 10, y1: 20, x2: 100, y2: 150 },
      });

      expect(rect.stateOverrides).toEqual({
        x1: 10,
        y1: 20,
        x2: 100,
        y2: 150,
      });
    });
  });

  describe('vgx.circle', () => {
    it('should create a circle instance', () => {
      const circle = vgx.circle();

      expect(circle.kind).toBe('instance');
      expect(circle.id).toMatch(/^circle_\d+$/);
      expect(circle.component.name).toBe('circle');
    });

    it('should accept custom id and state', () => {
      const circle = vgx.circle({
        id: 'myCircle',
        state: { cx: 50, cy: 50, r: 30 },
      });

      expect(circle.id).toBe('myCircle');
      expect(circle.stateOverrides).toEqual({ cx: 50, cy: 50, r: 30 });
    });
  });

  describe('vgx.svg', () => {
    it('should create an svg spec', () => {
      const svg = vgx.svg({
        width: 800,
        height: 600,
      });

      expect(svg.kind).toBe('svg');
      expect(svg.width).toBe(800);
      expect(svg.height).toBe(600);
      expect(svg.children).toEqual([]);
      expect(svg.bindings).toEqual([]);
    });

    it('should accept children', () => {
      const rect = vgx.rect();
      const circle = vgx.circle();

      const svg = vgx.svg({
        width: 800,
        height: 600,
        children: [rect, circle],
      });

      expect(svg.children).toHaveLength(2);
      expect(svg.children[0]).toBe(rect);
      expect(svg.children[1]).toBe(circle);
    });

    it('should accept bindings', () => {
      const rect1 = vgx.rect({ id: 'rect1' });
      const rect2 = vgx.rect({ id: 'rect2' });

      const binding = vgx.bind(
        { instance: rect1, anchor: 'sides.right' },
        { instance: rect2, anchor: 'sides.left' }
      );

      const svg = vgx.svg({
        width: 800,
        height: 600,
        children: [rect1, rect2],
        bindings: [binding],
      });

      expect(svg.bindings).toHaveLength(1);
      expect(svg.bindings[0]).toBe(binding);
    });
  });

  describe('vgx.bind', () => {
    it('should create a binding spec', () => {
      const rect1 = vgx.rect({ id: 'rect1' });
      const rect2 = vgx.rect({ id: 'rect2' });

      const binding = vgx.bind(
        { instance: rect1, anchor: 'center' },
        { instance: rect2, anchor: 'corners.topLeft' }
      );

      expect(binding.from.instanceId).toBe('rect1');
      expect(binding.from.anchorPath).toBe('center');
      expect(binding.to.instanceId).toBe('rect2');
      expect(binding.to.anchorPath).toBe('corners.topLeft');
    });
  });

  describe('complete scene', () => {
    it('should build a complete scene with instances and bindings', () => {
      const rect = vgx.rect({
        id: 'mainRect',
        state: { x1: 100, y1: 100, x2: 200, y2: 200 },
      });

      const circle = vgx.circle({
        id: 'myCircle',
        state: { cx: 150, cy: 150, r: 25 },
      });

      const scene = vgx.svg({
        width: 800,
        height: 600,
        children: [rect, circle],
        bindings: [
          vgx.bind(
            { instance: circle, anchor: 'center' },
            { instance: rect, anchor: 'center' }
          ),
        ],
      });

      expect(scene.kind).toBe('svg');
      expect(scene.children).toHaveLength(2);
      expect(scene.bindings).toHaveLength(1);
      expect(scene.bindings[0].from.instanceId).toBe('myCircle');
      expect(scene.bindings[0].to.instanceId).toBe('mainRect');
    });
  });
});
