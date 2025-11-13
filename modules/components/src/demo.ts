import { rectSchema, circleSchema } from './schemas';
import { compileComponentSchema } from './compile';
import { evaluate } from './expressions';

const compiledRect = compileComponentSchema(rectSchema);
const compiledCircle = compileComponentSchema(circleSchema);

const rectStateValues = {
  x1: 10,
  y1: 20,
  x2: 100,
  y2: 150
};

const circleStateValues = {
  cx: 50,
  cy: 50,
  r: 30
};

const output = document.getElementById('output');
if (output) {
  let result = '=== Rectangle Schema ===\n\n';
  result += JSON.stringify(compiledRect, null, 2);
  result += '\n\n=== Evaluated Rectangle Anchors ===\n\n';

  if (typeof compiledRect.anchors.width === 'object' && 'type' in compiledRect.anchors.width) {
    result += `Width: ${evaluate(compiledRect.anchors.width, rectStateValues)}\n`;
  }
  if (typeof compiledRect.anchors.height === 'object' && 'type' in compiledRect.anchors.height) {
    result += `Height: ${evaluate(compiledRect.anchors.height, rectStateValues)}\n`;
  }

  const rectCenter = compiledRect.anchors.center;
  if (rectCenter && typeof rectCenter === 'object' && 'kind' in rectCenter && rectCenter.kind === 'point') {
    const cx = evaluate(rectCenter.x, rectStateValues);
    const cy = evaluate(rectCenter.y, rectStateValues);
    result += `Center: (${cx}, ${cy})\n`;
  }

  result += '\n\n=== Circle Schema ===\n\n';
  result += JSON.stringify(compiledCircle, null, 2);
  result += '\n\n=== Evaluated Circle Anchors ===\n\n';

  if (typeof compiledCircle.anchors.radius === 'object' && 'type' in compiledCircle.anchors.radius) {
    result += `Radius: ${evaluate(compiledCircle.anchors.radius, circleStateValues)}\n`;
  }
  if (typeof compiledCircle.anchors.diameter === 'object' && 'type' in compiledCircle.anchors.diameter) {
    result += `Diameter: ${evaluate(compiledCircle.anchors.diameter, circleStateValues)}\n`;
  }

  const circleCenter = compiledCircle.anchors.center;
  if (circleCenter && typeof circleCenter === 'object' && 'kind' in circleCenter && circleCenter.kind === 'point') {
    const cx = evaluate(circleCenter.x, circleStateValues);
    const cy = evaluate(circleCenter.y, circleStateValues);
    result += `Center: (${cx}, ${cy})\n`;
  }

  output.textContent = result;
}
