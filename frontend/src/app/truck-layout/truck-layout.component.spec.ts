import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TruckLayoutComponent } from './truck-layout.component';

describe('TruckLayoutComponent', () => {
  let fixture: ComponentFixture<TruckLayoutComponent>;
  let component: TruckLayoutComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TruckLayoutComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TruckLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function wheelCount(): number {
    return (fixture.nativeElement as HTMLElement).querySelectorAll('rect.tire').length;
  }

  it('starts with three axles and ten tires', () => {
    expect(component['axles']().length).toBe(3);
    expect(component['totalTires']()).toBe(10);
    expect(wheelCount()).toBe(10);
  });

  it('adds an axle with four tires and selects it', () => {
    component['addAxle']();
    fixture.detectChanges();

    expect(component['axles']().length).toBe(4);
    expect(component['axles']().at(-1)?.tires).toBe(4);
    expect(component['selectedAxleId']()).toBe(4);
    expect(wheelCount()).toBe(14);
  });

  it('does not add past the maximum axle count', () => {
    for (let i = 0; i < 10; i++) {
      component['addAxle']();
    }
    fixture.detectChanges();

    expect(component['axles']().length).toBe(6);
    expect(component['canAdd']()).toBeFalse();
  });

  it('does not remove below the minimum axle count', () => {
    for (let i = 0; i < 10; i++) {
      component['removeAxle']();
    }
    fixture.detectChanges();

    expect(component['axles']().length).toBe(2);
    expect(component['canRemove']()).toBeFalse();
  });

  it('moves selection to the last remaining axle when the selected one is removed', () => {
    component['selectAxle'](3);
    component['removeAxle']();

    expect(component['selectedAxleId']()).toBe(2);
  });

  it('changes the tire count of only the chosen axle', () => {
    component['setTires'](2, 6);
    fixture.detectChanges();

    const axles = component['axles']();
    expect(axles.map(a => a.tires)).toEqual([2, 6, 4]);
    expect(wheelCount()).toBe(12);
    expect(component['selectedAxleId']()).toBe(2);
  });

  it('labels tires from outer to inner, per side', () => {
    component['setTires'](2, 4);
    fixture.detectChanges();

    const labels = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('text.tire-label'),
    ).map(el => el.textContent?.trim());

    expect(labels).toContain('2L1');
    expect(labels).toContain('2L2');
    expect(labels).toContain('2R1');
    expect(labels).toContain('2R2');
  });
});
