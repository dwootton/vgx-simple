import { vgx, compileScene } from "./src/index";

const rect1 = vgx.rect({
  id: "mainRect",
  state: { x1: 100, y1: 100, x2: 300, y2: 250 },
});

const rect2 = vgx.rect({
  id: "dragRect",
  state: { x1: 350, y1: 100, x2: 450, y2: 200 },
});

const circle1 = vgx.circle({
  id: "circle1",
  state: { cx: 200, cy: 175, r: 20 },
});

const circle2 = vgx.circle({
  id: "circle2",
  state: { cx: 400, cy: 150, r: 25 },
});

const scene = vgx.svg({
  width: 800,
  height: 600,
  children: [rect1, rect2, circle1, circle2],
  bindings: [
    vgx.bind(
      { instance: circle1, anchor: "center" },
      { instance: rect1, anchor: "center" }
    ),
    vgx.bind(
      { instance: circle2, anchor: "center" },
      { instance: rect2, anchor: "center" }
    ),
    vgx.bind(
      { instance: rect2, anchor: "sides.left" },
      { instance: rect1, anchor: "sides.right" }
    ),
  ],
});

console.log("=== VGX Scene (DSL) ===\n");
console.log(JSON.stringify(scene, null, 2));

console.log("\n\n=== Compiled Scene (Runtime Format) ===\n");
const compiled = compileScene(scene);
console.log(JSON.stringify(compiled, null, 2));
