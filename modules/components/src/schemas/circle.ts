import { Point } from "../geoms";
import { lit } from "../expressions";
import { ComponentSchema, makeStateRefs } from "./types";

const c = makeStateRefs(["cx", "cy", "r"]);

export const circleSchema: ComponentSchema = {
  kind: "component",
  name: "circle",
  state: c,
  anchors: {
    center: Point({
      x: c.cx,
      y: c.cy,
    }),
    radius: c.r,
    diameter: c.r.multiply(2),
    top: Point({
      x: c.cx,
      y: c.cy.subtract(c.r),
    }),
    bottom: Point({
      x: c.cx,
      y: c.cy.add(c.r),
    }),
    left: Point({
      x: c.cx.subtract(c.r),
      y: c.cy,
    }),
    right: Point({
      x: c.cx.add(c.r),
      y: c.cy,
    }),
  },
};
