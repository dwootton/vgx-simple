# VGX Modular

A modular component system with symbolic expressions and fluent API for geometric primitives.

## Project Structure

```
vgx-modular/
├── modules/
│   └── components/          # Core component module
│       ├── src/
│       │   ├── expressions.ts    # Symbolic expression system
│       │   ├── geoms.ts          # Geometric values (Point, Segment)
│       │   ├── marks/            # SVG marks
│       │   │   ├── circle.ts     # Circle mark
│       │   │   ├── rect.ts       # Rectangle mark
│       │   │   ├── line.ts       # Line mark
│       │   │   ├── text.ts       # Text mark
│       │   │   └── index.ts      # Exports
│       │   ├── events/           # Interaction events
│       │   │   ├── click.ts      # Click event
│       │   │   ├── drag.ts       # Drag event
│       │   │   └── index.ts      # Exports
│       │   ├── schemas/          # Component schemas
│       │   │   ├── types.ts      # Schema types
│       │   │   ├── rect.ts       # Rectangle component
│       │   │   ├── circle.ts     # Circle component
│       │   │   └── index.ts      # Exports
│       │   ├── compile.ts        # JSON compilation
│       │   ├── index.ts          # Main export
│       │   └── demo.ts           # Web demo
│       ├── tests/                # Unit tests
│       │   ├── marks/            # Mark tests
│       │   ├── events/           # Event tests
│       │   └── schemas/          # Schema tests
│       └── index.html            # Demo page
├── tests/
│   └── e2e/                 # Playwright e2e tests
└── package.json             # Monorepo root
```

## Setup

```bash
npm install
```

## Commands

### Testing

```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Run e2e tests
npm run test:e2e
```

### Development

```bash
# Start dev server (components demo)
npm run dev

# Build all modules
npm run build
```

### Module-specific commands

```bash
# Test only components module
cd modules/components
npm test

# Dev server for components module
cd modules/components
npm run dev
```

## Features

- **Fluent Expression API**: Build symbolic expressions with `.add()`, `.subtract()`, `.multiply()`, `.divide()`
- **Geometric Values**: `Point()` and `Segment()` helpers for defining geometric coordinates
- **SVG Marks**: `Circle()`, `Rect()`, `Line()`, `Text()` for defining visual elements with styling
- **Events**: `Click()` and `Drag()` for interaction specifications
- **Component Schemas**: Define reusable component templates with state and anchors (rect, circle)
- **JSON Compilation**: Compile fluent API to pure JSON-serializable format
- **Modular Architecture**: Each module is independently testable and deployable

## Example

```typescript
import { ref, Point, Segment, Circle, Rect, compileComponentSchema, makeStateRefs } from '@vgx/components';

// Using geoms in a schema
const r = makeStateRefs(['x1', 'y1', 'x2', 'y2']);

const rectSchema = {
  kind: 'component',
  name: 'rect',
  state: r,
  anchors: {
    width: r.x2.subtract(r.x1),
    center: Point({
      x: r.x1.add(r.x2).divide(2),
      y: r.y1.add(r.y2).divide(2),
    }),
  },
};

// Using marks
const circleMark = Circle({
  cx: ref('cx'),
  cy: ref('cy'),
  r: ref('r'),
  fill: 'blue',
  stroke: 'black',
  strokeWidth: 2,
});

const compiled = compileComponentSchema(rectSchema);
console.log(JSON.stringify(compiled, null, 2));
```
