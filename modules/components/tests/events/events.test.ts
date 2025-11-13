import { describe, it, expect } from 'vitest';
import { Click, Drag } from '../../src/events';

describe('Events', () => {
  describe('Click', () => {
    it('should create click event with basic properties', () => {
      const click = Click({
        target: 'button',
        handler: 'handleClick',
      });

      expect(click.kind).toBe('click');
      expect(click.target).toBe('button');
      expect(click.handler).toBe('handleClick');
    });

    it('should create click event with propagation control', () => {
      const click = Click({
        target: 'button',
        handler: 'handleClick',
        stopPropagation: true,
        preventDefault: true,
      });

      expect(click.stopPropagation).toBe(true);
      expect(click.preventDefault).toBe(true);
    });
  });

  describe('Drag', () => {
    it('should create drag event with basic properties', () => {
      const drag = Drag({
        target: 'handle',
        onDragMove: 'handleDragMove',
      });

      expect(drag.kind).toBe('drag');
      expect(drag.target).toBe('handle');
      expect(drag.onDragMove).toBe('handleDragMove');
    });

    it('should create drag event with all handlers', () => {
      const drag = Drag({
        target: 'handle',
        onDragStart: 'handleDragStart',
        onDragMove: 'handleDragMove',
        onDragEnd: 'handleDragEnd',
      });

      expect(drag.onDragStart).toBe('handleDragStart');
      expect(drag.onDragMove).toBe('handleDragMove');
      expect(drag.onDragEnd).toBe('handleDragEnd');
    });

    it('should create drag event with constraints', () => {
      const drag = Drag({
        target: 'handle',
        onDragMove: 'handleDragMove',
        constrainX: true,
        constrainY: false,
      });

      expect(drag.constrainX).toBe(true);
      expect(drag.constrainY).toBe(false);
    });

    it('should create drag event with bounds', () => {
      const drag = Drag({
        target: 'handle',
        onDragMove: 'handleDragMove',
        bounds: {
          minX: 0,
          maxX: 100,
          minY: 0,
          maxY: 100,
        },
      });

      expect(drag.bounds).toEqual({
        minX: 0,
        maxX: 100,
        minY: 0,
        maxY: 100,
      });
    });
  });
});
