import { Expr } from "../expressions";

export interface LineMarkSpec {
  kind: "line";
  x1: Expr;
  y1: Expr;
  x2: Expr;
  y2: Expr;
  stroke?: string;
  strokeWidth?: Expr | number;
  opacity?: Expr | number;
  strokeDasharray?: string;
}

export function Line(args: {
  x1: Expr;
  y1: Expr;
  x2: Expr;
  y2: Expr;
  stroke?: string;
  strokeWidth?: Expr | number;
  opacity?: Expr | number;
  strokeDasharray?: string;
}): LineMarkSpec {
  return {
    kind: "line",
    x1: args.x1,
    y1: args.y1,
    x2: args.x2,
    y2: args.y2,
    stroke: args.stroke,
    strokeWidth: args.strokeWidth,
    opacity: args.opacity,
    strokeDasharray: args.strokeDasharray,
  };
}
