import { describe, it, expect } from 'vitest';
import { vgx } from '../src/api';
import { compileScene } from '../src/compile';

describe('Scene Compilation', () => {
  it('should compile a simple scene', () => {
    const rect = vgx.rect({ id: 'rect1' });
    const scene = vgx.svg({
      width: 800,
      height: 600,
      children: [rect],
    });

    const compiled = compileScene(scene);

    expect(compiled.kind).toBe('scene');
    expect(compiled.width).toBe(800);
    expect(compiled.height).toBe(600);
    expect(compiled.instances).toHaveLength(1);
    expect(compiled.instances[0].id).toBe('rect1');
    expect(compiled.instances[0].componentName).toBe('rect');
  });

  it('should compile state overrides', () => {
    const rect = vgx.rect({
      id: 'rect1',
      state: { x1: 10, y1: 20, x2: 100, y2: 150 },
    });

    const scene = vgx.svg({
      width: 800,
      height: 600,
      children: [rect],
    });

    const compiled = compileScene(scene);

    expect(compiled.instances[0].stateOverrides).toEqual({
      x1: 10,
      y1: 20,
      x2: 100,
      y2: 150,
    });
  });

  it('should compile bindings', () => {
    const rect1 = vgx.rect({ id: 'rect1' });
    const rect2 = vgx.rect({ id: 'rect2' });

    const scene = vgx.svg({
      width: 800,
      height: 600,
      children: [rect1, rect2],
      bindings: [
        vgx.bind(
          { instance: rect1, anchor: 'sides.right' },
          { instance: rect2, anchor: 'sides.left' }
        ),
      ],
    });

    const compiled = compileScene(scene);

    expect(compiled.bindings).toHaveLength(1);
    expect(compiled.bindings[0].from.instanceId).toBe('rect1');
    expect(compiled.bindings[0].from.anchorPath).toBe('sides.right');
    expect(compiled.bindings[0].to.instanceId).toBe('rect2');
    expect(compiled.bindings[0].to.anchorPath).toBe('sides.left');
  });

  it('should compile component schemas to JSON', () => {
    const rect = vgx.rect({ id: 'rect1' });
    const scene = vgx.svg({
      width: 800,
      height: 600,
      children: [rect],
    });

    const compiled = compileScene(scene);

    expect(compiled.instances[0].component.kind).toBe('component');
    expect(compiled.instances[0].component.name).toBe('rect');
    expect(compiled.instances[0].component.state).toBeDefined();
    expect(compiled.instances[0].component.anchors).toBeDefined();
  });

  it('should compile multiple instances and bindings', () => {
    const rect = vgx.rect({ id: 'rect1' });
    const circle1 = vgx.circle({ id: 'circle1' });
    const circle2 = vgx.circle({ id: 'circle2' });

    const scene = vgx.svg({
      width: 800,
      height: 600,
      children: [rect, circle1, circle2],
      bindings: [
        vgx.bind(
          { instance: circle1, anchor: 'center' },
          { instance: rect, anchor: 'corners.topLeft' }
        ),
        vgx.bind(
          { instance: circle2, anchor: 'center' },
          { instance: rect, anchor: 'corners.bottomRight' }
        ),
      ],
    });

    const compiled = compileScene(scene);

    expect(compiled.instances).toHaveLength(3);
    expect(compiled.bindings).toHaveLength(2);
    expect(JSON.stringify(compiled)).toBeDefined();
  });
});
