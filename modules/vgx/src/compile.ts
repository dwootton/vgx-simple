import { compileComponentSchema, type JsonComponentSchema } from "@vgx/components";
import { VgxProgram, InstanceSpec, BindingSpec } from "./types";

export interface CompiledInstance {
  id: string;
  componentName: string;
  component: JsonComponentSchema;
  stateOverrides?: Record<string, number>;
}

export interface CompiledBinding {
  from: { instanceId: string; anchorPath: string };
  to: { instanceId: string; anchorPath: string };
}

export interface CompiledScene {
  kind: "scene";
  width: number;
  height: number;
  instances: CompiledInstance[];
  bindings: CompiledBinding[];
}

export function compileScene(program: VgxProgram): CompiledScene {
  const instances: CompiledInstance[] = program.children.map((inst) => ({
    id: inst.id,
    componentName: inst.component.name,
    component: compileComponentSchema(inst.component),
    stateOverrides: inst.stateOverrides,
  }));

  const bindings: CompiledBinding[] = program.bindings.map((binding) => ({
    from: binding.from,
    to: binding.to,
  }));

  return {
    kind: "scene",
    width: program.width,
    height: program.height,
    instances,
    bindings,
  };
}
