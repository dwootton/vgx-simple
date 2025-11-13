import { ComponentSchema, AnchorsSpec, AnchorGroup, AnchorLeaf } from "./schemas/types";
import { GeomSpec, PointGeomSpec, LineGeomSpec } from "./geoms";
import { Expr, Expression } from "./expressions";
import {
  CircleMarkSpec,
  RectMarkSpec,
  LineMarkSpec,
  TextMarkSpec,
  MarkSpec,
} from "./marks";

export interface JsonPointGeomSpec {
  kind: "point";
  x: Expression;
  y: Expression;
}

export interface JsonLineGeomSpec {
  kind: "line";
  x1: Expression;
  y1: Expression;
  x2: Expression;
  y2: Expression;
  constrain?: "x" | "y";
}

export type JsonGeomSpec = JsonPointGeomSpec | JsonLineGeomSpec;

export interface JsonCircleMarkSpec {
  kind: "circle";
  cx: Expression;
  cy: Expression;
  r: Expression;
  fill?: string;
  stroke?: string;
  strokeWidth?: Expression | number;
  opacity?: Expression | number;
}

export interface JsonRectMarkSpec {
  kind: "rect";
  x: Expression;
  y: Expression;
  width: Expression;
  height: Expression;
  fill?: string;
  stroke?: string;
  strokeWidth?: Expression | number;
  opacity?: Expression | number;
  rx?: Expression | number;
  ry?: Expression | number;
}

export interface JsonLineMarkSpec {
  kind: "line";
  x1: Expression;
  y1: Expression;
  x2: Expression;
  y2: Expression;
  stroke?: string;
  strokeWidth?: Expression | number;
  opacity?: Expression | number;
  strokeDasharray?: string;
}

export interface JsonTextMarkSpec {
  kind: "text";
  x: Expression;
  y: Expression;
  content: string | Expression;
  fill?: string;
  fontSize?: Expression | number;
  fontFamily?: string;
  fontWeight?: string | number;
  textAnchor?: "start" | "middle" | "end";
  opacity?: Expression | number;
}

export type JsonMarkSpec =
  | JsonCircleMarkSpec
  | JsonRectMarkSpec
  | JsonLineMarkSpec
  | JsonTextMarkSpec;

export type JsonAnchorLeaf = Expression | JsonGeomSpec | JsonMarkSpec;

export interface JsonAnchorGroup {
  [key: string]: JsonAnchorLeaf | JsonAnchorGroup;
}

export interface JsonComponentSchema {
  kind: "component";
  name: string;
  state: Record<string, Expression>;
  anchors: JsonAnchorGroup;
  marks?: JsonMarkSpec[];
}

function isExpr(value: any): value is Expr {
  return value instanceof Expr;
}

function isGeomSpec(value: any): value is GeomSpec {
  return (
    value &&
    typeof value === "object" &&
    typeof value.kind === "string" &&
    (value.kind === "point" || value.kind === "line")
  );
}

function isMarkSpec(value: any): value is MarkSpec {
  return (
    value &&
    typeof value === "object" &&
    typeof value.kind === "string" &&
    (value.kind === "circle" ||
      value.kind === "rect" ||
      value.kind === "line" ||
      value.kind === "text")
  );
}

function toExpressionOrValue(value: Expr | number | string): Expression | number | string {
  if (value instanceof Expr) return value.expr;
  return value;
}

function compilePointGeom(geom: PointGeomSpec): JsonPointGeomSpec {
  return {
    kind: "point",
    x: geom.x.expr,
    y: geom.y.expr,
  };
}

function compileLineGeom(geom: LineGeomSpec): JsonLineGeomSpec {
  return {
    kind: "line",
    x1: geom.x1.expr,
    y1: geom.y1.expr,
    x2: geom.x2.expr,
    y2: geom.y2.expr,
    constrain: geom.constrain,
  };
}

function compileGeom(geom: GeomSpec): JsonGeomSpec {
  if (geom.kind === "point") {
    return compilePointGeom(geom);
  } else {
    return compileLineGeom(geom);
  }
}

function compileCircleMark(mark: CircleMarkSpec): JsonCircleMarkSpec {
  return {
    kind: "circle",
    cx: mark.cx.expr,
    cy: mark.cy.expr,
    r: mark.r.expr,
    fill: mark.fill,
    stroke: mark.stroke,
    strokeWidth:
      mark.strokeWidth !== undefined
        ? toExpressionOrValue(mark.strokeWidth)
        : undefined,
    opacity:
      mark.opacity !== undefined ? toExpressionOrValue(mark.opacity) : undefined,
  };
}

function compileRectMark(mark: RectMarkSpec): JsonRectMarkSpec {
  return {
    kind: "rect",
    x: mark.x.expr,
    y: mark.y.expr,
    width: mark.width.expr,
    height: mark.height.expr,
    fill: mark.fill,
    stroke: mark.stroke,
    strokeWidth:
      mark.strokeWidth !== undefined
        ? toExpressionOrValue(mark.strokeWidth)
        : undefined,
    opacity:
      mark.opacity !== undefined ? toExpressionOrValue(mark.opacity) : undefined,
    rx: mark.rx !== undefined ? toExpressionOrValue(mark.rx) : undefined,
    ry: mark.ry !== undefined ? toExpressionOrValue(mark.ry) : undefined,
  };
}

function compileLineMark(mark: LineMarkSpec): JsonLineMarkSpec {
  return {
    kind: "line",
    x1: mark.x1.expr,
    y1: mark.y1.expr,
    x2: mark.x2.expr,
    y2: mark.y2.expr,
    stroke: mark.stroke,
    strokeWidth:
      mark.strokeWidth !== undefined
        ? toExpressionOrValue(mark.strokeWidth)
        : undefined,
    opacity:
      mark.opacity !== undefined ? toExpressionOrValue(mark.opacity) : undefined,
    strokeDasharray: mark.strokeDasharray,
  };
}

function compileTextMark(mark: TextMarkSpec): JsonTextMarkSpec {
  return {
    kind: "text",
    x: mark.x.expr,
    y: mark.y.expr,
    content: typeof mark.content === "string" ? mark.content : mark.content.expr,
    fill: mark.fill,
    fontSize:
      mark.fontSize !== undefined ? toExpressionOrValue(mark.fontSize) : undefined,
    fontFamily: mark.fontFamily,
    fontWeight: mark.fontWeight,
    textAnchor: mark.textAnchor,
    opacity:
      mark.opacity !== undefined ? toExpressionOrValue(mark.opacity) : undefined,
  };
}

function compileMark(mark: MarkSpec): JsonMarkSpec {
  switch (mark.kind) {
    case "circle":
      return compileCircleMark(mark);
    case "rect":
      return compileRectMark(mark);
    case "line":
      return compileLineMark(mark);
    case "text":
      return compileTextMark(mark);
  }
}

export function compileAnchors(anchors: AnchorsSpec): JsonAnchorGroup {
  const out: JsonAnchorGroup = {};

  for (const [key, value] of Object.entries(anchors)) {
    if (isExpr(value)) {
      out[key] = value.expr;
    } else if (isMarkSpec(value)) {
      out[key] = compileMark(value);
    } else if (isGeomSpec(value)) {
      out[key] = compileGeom(value);
    } else if (value && typeof value === "object") {
      out[key] = compileAnchors(value as AnchorGroup);
    } else {
      throw new Error(`Unsupported anchor value at key "${key}"`);
    }
  }

  return out;
}

export function compileComponentSchema(
  schema: ComponentSchema
): JsonComponentSchema {
  const jsonState: Record<string, Expression> = {};
  for (const [name, expr] of Object.entries(schema.state)) {
    jsonState[name] = expr.expr;
  }

  const jsonAnchors = compileAnchors(schema.anchors);

  const jsonMarks = schema.marks?.map(compileMark);

  return {
    kind: "component",
    name: schema.name,
    state: jsonState,
    anchors: jsonAnchors,
    marks: jsonMarks,
  };
}
