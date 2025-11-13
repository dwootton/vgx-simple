export { Click, type ClickEventSpec } from "./click";
export { Drag, type DragEventSpec } from "./drag";

export type EventSpec =
  | import("./click").ClickEventSpec
  | import("./drag").DragEventSpec;
