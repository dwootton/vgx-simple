import { Expr } from "../expressions";

export interface TextMarkSpec {
  kind: "text";
  x: Expr;
  y: Expr;
  content: string | Expr;
  fill?: string;
  fontSize?: Expr | number;
  fontFamily?: string;
  fontWeight?: string | number;
  textAnchor?: "start" | "middle" | "end";
  opacity?: Expr | number;
}

export function Text(args: {
  x: Expr;
  y: Expr;
  content: string | Expr;
  fill?: string;
  fontSize?: Expr | number;
  fontFamily?: string;
  fontWeight?: string | number;
  textAnchor?: "start" | "middle" | "end";
  opacity?: Expr | number;
}): TextMarkSpec {
  return {
    kind: "text",
    x: args.x,
    y: args.y,
    content: args.content,
    fill: args.fill,
    fontSize: args.fontSize,
    fontFamily: args.fontFamily,
    fontWeight: args.fontWeight,
    textAnchor: args.textAnchor,
    opacity: args.opacity,
  };
}
