import { Expr } from "./expressions";

export interface PointGeomSpec {
  kind: "point";
  x: Expr;
  y: Expr;
}

export interface LineGeomSpec {
  kind: "line";
  x1: Expr;
  y1: Expr;
  x2: Expr;
  y2: Expr;
  constrain?: "x" | "y";
}

export type GeomSpec = PointGeomSpec | LineGeomSpec;

export function Point(args: { x: Expr; y: Expr;  }): PointGeomSpec {
  return {
    kind: "point",
    x: args.x,
    y: args.y,
  };
}

export function Segment(args: {
  x1: Expr;
  y1: Expr;
  x2: Expr;
  y2: Expr;
  constrain?: "x" | "y";
}): LineGeomSpec {
  return {
    kind: "line",
    x1: args.x1,
    y1: args.y1,
    x2: args.x2,
    y2: args.y2,
    constrain: args.constrain,
  };
}
