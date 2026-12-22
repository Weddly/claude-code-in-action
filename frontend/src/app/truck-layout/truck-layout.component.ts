import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { buildTruckDrawing, WHEEL_HEIGHT, WHEEL_WIDTH } from './truck-drawing';
import { AXLE_MAX, AXLE_MIN, Axle, TIRE_OPTIONS, TireCount } from './truck-layout.model';

const NEW_AXLE_TIRES: TireCount = 4;

@Component({
  selector: 'app-truck-layout',
  templateUrl: './truck-layout.component.html',
  styleUrl: './truck-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TruckLayoutComponent {
  protected readonly tireOptions = TIRE_OPTIONS;
  protected readonly wheelWidth = WHEEL_WIDTH;
  protected readonly wheelHeight = WHEEL_HEIGHT;

  protected readonly axles = signal<readonly Axle[]>([
    { id: 1, tires: 2 },
    { id: 2, tires: 4 },
    { id: 3, tires: 4 },
  ]);
  protected readonly selectedAxleId = signal<number>(1);
  private nextAxleId = 4;

  protected readonly drawing = computed(() => buildTruckDrawing(this.axles()));
  protected readonly totalTires = computed(() =>
    this.axles().reduce((sum, axle) => sum + axle.tires, 0),
  );
  protected readonly canAdd = computed(() => this.axles().length < AXLE_MAX);
  protected readonly canRemove = computed(() => this.axles().length > AXLE_MIN);

  protected addAxle(): void {
    if (!this.canAdd()) {
      return;
    }
    const axle: Axle = { id: this.nextAxleId++, tires: NEW_AXLE_TIRES };
    this.axles.update(list => [...list, axle]);
    this.selectedAxleId.set(axle.id);
  }

  protected removeAxle(): void {
    if (!this.canRemove()) {
      return;
    }
    const remaining = this.axles().slice(0, -1);
    this.axles.set(remaining);

    const last = remaining.at(-1);
    if (last && !remaining.some(axle => axle.id === this.selectedAxleId())) {
      this.selectedAxleId.set(last.id);
    }
  }

  protected setTires(axleId: number, tires: TireCount): void {
    this.axles.update(list =>
      list.map(axle => (axle.id === axleId ? { ...axle, tires } : axle)),
    );
    this.selectedAxleId.set(axleId);
  }

  protected selectAxle(axleId: number): void {
    this.selectedAxleId.set(axleId);
  }
}
