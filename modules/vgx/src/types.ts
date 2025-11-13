import { ComponentSchema } from "@vgx/components";

export interface InstanceSpec {
  kind: "instance";
  id: string;
  component: ComponentSchema;
  stateOverrides?: Record<string, number>;
}

export interface BindingSpec {
  from: { instanceId: string; anchorPath: string };
  to: { instanceId: string; anchorPath: string };
}

export interface SvgSpec {
  kind: "svg";
  width: number;
  height: number;
  children: InstanceSpec[];
  bindings: BindingSpec[];
}

export type VgxProgram = SvgSpec;
