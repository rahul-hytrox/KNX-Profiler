import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OdometerCounter } from './odometer-counter';

describe('OdometerCounter', () => {
  let component: OdometerCounter;
  let fixture: ComponentFixture<OdometerCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OdometerCounter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OdometerCounter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
