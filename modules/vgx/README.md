# @vgx/vgx

Scene authoring DSL for VGX. Provides a high-level API for building interactive visualizations with component instances and bindings.

## Overview

This module sits on top of `@vgx/components` and provides:
- **Scene DSL**: Fluent API for authoring scenes (`vgx.svg()`, `vgx.rect()`, `vgx.circle()`)
- **Instance Management**: Create component instances with custom IDs and state
- **Binding System**: Connect anchors between instances
- **Scene Compilation**: Convert DSL to runtime-ready format

## Usage

```typescript
import { vgx, compileScene } from '@vgx/vgx';

// Create instances
const rect = vgx.rect({
  id: 'myRect',
  state: { x1: 100, y1: 100, x2: 200, y2: 200 }
});

const circle = vgx.circle({
  id: 'myCircle',
  state: { cx: 150, cy: 150, r: 25 }
});

// Build scene with bindings
const scene = vgx.svg({
  width: 800,
  height: 600,
  children: [rect, circle],
  bindings: [
    vgx.bind(
      { instance: circle, anchor: 'center' },
      { instance: rect, anchor: 'center' }
    )
  ]
});

// Compile to runtime format
const compiled = compileScene(scene);
console.log(JSON.stringify(compiled, null, 2));
```

## API

### `vgx.rect(options?)`
Create a rectangle instance.
- `options.id?: string` - Custom instance ID (auto-generated if omitted)
- `options.state?: Record<string, number>` - Initial state values

### `vgx.circle(options?)`
Create a circle instance.
- `options.id?: string` - Custom instance ID
- `options.state?: Record<string, number>` - Initial state values

### `vgx.svg(args)`
Create the root SVG scene.
- `args.width: number` - Canvas width
- `args.height: number` - Canvas height
- `args.children?: InstanceSpec[]` - Component instances
- `args.bindings?: BindingSpec[]` - Anchor bindings

### `vgx.bind(from, to)`
Create a binding between two anchors.
- `from.instance: InstanceSpec` - Source instance
- `from.anchor: string` - Anchor path (e.g., `"center"`, `"sides.right"`)
- `to.instance: InstanceSpec` - Target instance
- `to.anchor: string` - Anchor path

### `compileScene(program)`
Compile a scene to runtime format.
- Returns `CompiledScene` with flattened instances and bindings

## Architecture

```
VgxProgram (DSL)
    ↓
compileScene()
    ↓
CompiledScene (Runtime)
```

**Types:**
- `InstanceSpec`: Component instance with ID and optional state overrides
- `BindingSpec`: Connection between two anchors
- `SvgSpec`: Root scene container
- `CompiledScene`: Flattened, runtime-ready format

## Examples

Run the demo:
```bash
npx ts-node demo.ts
```
