export interface DragEventSpec {
  kind: "drag";
  target: string;
  onDragStart?: string;
  onDragMove?: string;
  onDragEnd?: string;
  constrainX?: boolean;
  constrainY?: boolean;
  bounds?: {
    minX?: number;
    maxX?: number;
    minY?: number;
    maxY?: number;
  };
}

export function Drag(args: {
  target: string;
  onDragStart?: string;
  onDragMove?: string;
  onDragEnd?: string;
  constrainX?: boolean;
  constrainY?: boolean;
  bounds?: {
    minX?: number;
    maxX?: number;
    minY?: number;
    maxY?: number;
  };
}): DragEventSpec {
  return {
    kind: "drag",
    target: args.target,
    onDragStart: args.onDragStart,
    onDragMove: args.onDragMove,
    onDragEnd: args.onDragEnd,
    constrainX: args.constrainX,
    constrainY: args.constrainY,
    bounds: args.bounds,
  };
}
