import { Point, Segment } from "../geoms";
import { ComponentSchema, makeStateRefs } from "./types";

const r = makeStateRefs(["x1", "y1", "x2", "y2"]);

export const rectSchema: ComponentSchema = {
  kind: "component",
  name: "rect",
  state: r,
  anchors: {
    width: r.x2.subtract(r.x1),
    height: r.y2.subtract(r.y1),
    center: Point({
      x: r.x1.add(r.x2).divide(2),
      y: r.y1.add(r.y2).divide(2),
    }),
    corners: {
      topLeft: Point({
        x: r.x1,
        y: r.y1,
      }),
      topRight: Point({
        x: r.x2,
        y: r.y1,
      }),
      bottomLeft: Point({
        x: r.x1,
        y: r.y2,
      }),
      bottomRight: Point({
        x: r.x2,
        y: r.y2,
      }),
    },
    sides: {
      right: Segment({
        x1: r.x2,
        y1: r.y1,
        x2: r.x2,
        y2: r.y2,
        constrain: "x",
      }),
      top: Segment({
        x1: r.x1,
        y1: r.y1,
        x2: r.x2,
        y2: r.y1,
        constrain: "y",
      }),
      bottom: Segment({
        x1: r.x1,
        y1: r.y2,
        x2: r.x2,
        y2: r.y2,
        constrain: "y",
      }),
    },
  },
};
