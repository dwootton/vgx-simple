import { rectSchema, circleSchema } from "@vgx/components";
import { InstanceSpec, BindingSpec, SvgSpec } from "./types";

let idCounter = 0;
function genId(prefix: string): string {
  idCounter += 1;
  return `${prefix}_${idCounter}`;
}

export const vgx = {
  rect(options?: { id?: string; state?: Record<string, number> }): InstanceSpec {
    return {
      kind: "instance",
      id: options?.id ?? genId("rect"),
      component: rectSchema,
      stateOverrides: options?.state,
    };
  },

  circle(options?: { id?: string; state?: Record<string, number> }): InstanceSpec {
    return {
      kind: "instance",
      id: options?.id ?? genId("circle"),
      component: circleSchema,
      stateOverrides: options?.state,
    };
  },

  svg(args: {
    width: number;
    height: number;
    children?: InstanceSpec[];
    bindings?: BindingSpec[];
  }): SvgSpec {
    return {
      kind: "svg",
      width: args.width,
      height: args.height,
      children: args.children ?? [],
      bindings: args.bindings ?? [],
    };
  },

  bind(
    from: { instance: InstanceSpec; anchor: string },
    to: { instance: InstanceSpec; anchor: string }
  ): BindingSpec {
    return {
      from: { instanceId: from.instance.id, anchorPath: from.anchor },
      to: { instanceId: to.instance.id, anchorPath: to.anchor },
    };
  },
};
