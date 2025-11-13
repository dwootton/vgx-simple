export { Circle, type CircleMarkSpec } from "./circle";
export { Rect, type RectMarkSpec } from "./rect";
export { Line, type LineMarkSpec } from "./line";
export { Text, type TextMarkSpec } from "./text";

export type MarkSpec = 
  | import("./circle").CircleMarkSpec
  | import("./rect").RectMarkSpec
  | import("./line").LineMarkSpec
  | import("./text").TextMarkSpec;
