export type Op = "+" | "-" | "*" | "/";

export type Expression =
  | { type: "ref"; name: string }
  | { type: "literal"; value: number }
  | { type: "op"; op: Op; left: Expression; right: Expression };

export class Expr {
  constructor(public expr: Expression) {}

  add(other: Expr | number | string): Expr {
    return new Expr({
      type: "op",
      op: "+",
      left: this.expr,
      right: toExpression(other),
    });
  }

  subtract(other: Expr | number | string): Expr {
    return new Expr({
      type: "op",
      op: "-",
      left: this.expr,
      right: toExpression(other),
    });
  }

  multiply(other: Expr | number | string): Expr {
    return new Expr({
      type: "op",
      op: "*",
      left: this.expr,
      right: toExpression(other),
    });
  }

  divide(other: Expr | number | string): Expr {
    return new Expr({
      type: "op",
      op: "/",
      left: this.expr,
      right: toExpression(other),
    });
  }

  toString(): string {
    return exprToString(this.expr);
  }

  evaluate(values: Record<string, number>): number {
    return evaluate(this.expr, values);
  }
}

function toExpression(value: Expr | number | string): Expression {
  if (value instanceof Expr) return value.expr;
  if (typeof value === "number") return { type: "literal", value };
  if (typeof value === "string") return { type: "ref", name: value };
  throw new Error(`Cannot convert ${value} to expression`);
}

export function ref(name: string): Expr {
  return new Expr({ type: "ref", name });
}

export function lit(value: number): Expr {
  return new Expr({ type: "literal", value });
}

export function exprToString(expr: Expression): string {
  if (expr.type === "ref") {
    return expr.name;
  } else if (expr.type === "literal") {
    return String(expr.value);
  } else {
    return `(${exprToString(expr.left)} ${expr.op} ${exprToString(expr.right)})`;
  }
}

export function extractRefs(expr: Expression): Set<string> {
  const refs = new Set<string>();

  function visit(e: Expression) {
    if (e.type === "ref") {
      refs.add(e.name);
    } else if (e.type === "op") {
      visit(e.left);
      visit(e.right);
    }
  }

  visit(expr);
  return refs;
}

export function evaluate(expr: Expression, values: Record<string, number>): number {
  if (expr.type === "ref") {
    if (!(expr.name in values)) {
      throw new Error(
        `No value for '${expr.name}' (available: ${Object.keys(values).join(", ")})`
      );
    }
    return values[expr.name];
  } else if (expr.type === "literal") {
    return expr.value;
  } else {
    const l = evaluate(expr.left, values);
    const r = evaluate(expr.right, values);
    switch (expr.op) {
      case "+": return l + r;
      case "-": return l - r;
      case "*": return l * r;
      case "/": return l / r;
    }
  }
}
