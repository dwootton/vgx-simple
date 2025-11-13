import { Expr, ref } from "../expressions";
import { GeomSpec } from "../geoms";
import { MarkSpec } from "../marks";

export type StateSpec = Record<string, Expr>;

export type AnchorLeaf = Expr | GeomSpec;

export interface AnchorGroup {
  [key: string]: AnchorLeaf | AnchorGroup;
}

export type AnchorsSpec = AnchorGroup;

export interface ComponentSchema {
  kind: "component";
  name: string;
  state: StateSpec;
  anchors: AnchorsSpec;
  marks?: MarkSpec[];
}

export function makeStateRefs(names: string[]): StateSpec {
  const result: StateSpec = {};
  for (const name of names) {
    result[name] = ref(name);
  }
  return result;
}
