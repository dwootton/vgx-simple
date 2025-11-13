import { Expr } from "../expressions";

export interface RectMarkSpec {
  kind: "rect";
  x: Expr;
  y: Expr;
  width: Expr;
  height: Expr;
  fill?: string;
  stroke?: string;
  strokeWidth?: Expr | number;
  opacity?: Expr | number;
  rx?: Expr | number;
  ry?: Expr | number;
}

export function Rect(args: {
  x: Expr;
  y: Expr;
  width: Expr;
  height: Expr;
  fill?: string;
  stroke?: string;
  strokeWidth?: Expr | number;
  opacity?: Expr | number;
  rx?: Expr | number;
  ry?: Expr | number;
}): RectMarkSpec {
  return {
    kind: "rect",
    x: args.x,
    y: args.y,
    width: args.width,
    height: args.height,
    fill: args.fill,
    stroke: args.stroke,
    strokeWidth: args.strokeWidth,
    opacity: args.opacity,
    rx: args.rx,
    ry: args.ry,
  };
}
