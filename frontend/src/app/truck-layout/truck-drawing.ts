import { Axle } from './truck-layout.model';

export const WHEEL_WIDTH = 30;
export const WHEEL_HEIGHT = 54;

const VIEW_WIDTH = 400;
const CENTER_X = 200;
const FIRST_AXLE_Y = 230;
const AXLE_SPACING = 80;
const CHASSIS_OVERHANG = 44;
const BOTTOM_MARGIN = 24;

export interface WheelDrawing {
  readonly label: string;
  readonly cx: number;
  readonly cy: number;
  readonly left: number;
  readonly top: number;
}

export interface AxleDrawing {
  readonly axleId: number;
  readonly number: number;
  readonly beamX1: number;
  readonly beamX2: number;
  readonly y: number;
  readonly wheels: readonly WheelDrawing[];
}

export interface TruckDrawing {
  readonly viewBox: string;
  readonly chassisBottom: number;
  readonly axles: readonly AxleDrawing[];
}

// Positions are numbered outer to inner per side, so `2L1` is the outermost left tire on axle 2.
export function buildTruckDrawing(axles: readonly Axle[]): TruckDrawing {
  const axleDrawings = axles.map((axle, index): AxleDrawing => {
    const number = index + 1;
    const y = FIRST_AXLE_Y + index * AXLE_SPACING;
    const perSide = axle.tires / 2;
    const wheels: WheelDrawing[] = [];

    for (const side of ['L', 'R'] as const) {
      const sign = side === 'L' ? -1 : 1;
      for (let inner = 0; inner < perSide; inner++) {
        // A single tire per side sits wider than a dual pair so the outline clears the chassis.
        const offset = perSide === 1 ? 96 : 78 + inner * 36;
        const cx = CENTER_X + sign * offset;
        wheels.push({
          label: `${number}${side}${perSide - inner}`,
          cx,
          cy: y,
          left: cx - WHEEL_WIDTH / 2,
          top: y - WHEEL_HEIGHT / 2,
        });
      }
    }

    const xs = wheels.map(w => w.cx);
    return {
      axleId: axle.id,
      number,
      beamX1: Math.min(...xs),
      beamX2: Math.max(...xs),
      y,
      wheels,
    };
  });

  const lastY = FIRST_AXLE_Y + (axles.length - 1) * AXLE_SPACING;
  const chassisBottom = lastY + CHASSIS_OVERHANG;
  const height = chassisBottom + BOTTOM_MARGIN;

  return {
    viewBox: `0 0 ${VIEW_WIDTH} ${height}`,
    chassisBottom,
    axles: axleDrawings,
  };
}
