export type TireCount = 2 | 4 | 6;

export interface Axle {
  readonly id: number;
  tires: TireCount;
}

export const AXLE_MIN = 2;
export const AXLE_MAX = 6;
export const TIRE_OPTIONS: readonly TireCount[] = [2, 4, 6];
