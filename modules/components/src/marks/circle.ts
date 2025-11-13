import { Expr } from "../expressions";

export interface CircleMarkSpec {
  kind: "circle";
  cx: Expr;
  cy: Expr;
  r: Expr;
  fill?: string;
  stroke?: string;
  strokeWidth?: Expr | number;
  opacity?: Expr | number;
}

export function Circle(args: {
  cx: Expr;
  cy: Expr;
  r: Expr;
  fill?: string;
  stroke?: string;
  strokeWidth?: Expr | number;
  opacity?: Expr | number;
}): CircleMarkSpec {
  return {
    kind: "circle",
    cx: args.cx,
    cy: args.cy,
    r: args.r,
    fill: args.fill,
    stroke: args.stroke,
    strokeWidth: args.strokeWidth,
    opacity: args.opacity,
  };
}
