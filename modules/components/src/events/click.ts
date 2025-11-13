export interface ClickEventSpec {
  kind: "click";
  target: string;
  handler: string;
  stopPropagation?: boolean;
  preventDefault?: boolean;
}

export function Click(args: {
  target: string;
  handler: string;
  stopPropagation?: boolean;
  preventDefault?: boolean;
}): ClickEventSpec {
  return {
    kind: "click",
    target: args.target,
    handler: args.handler,
    stopPropagation: args.stopPropagation,
    preventDefault: args.preventDefault,
  };
}
