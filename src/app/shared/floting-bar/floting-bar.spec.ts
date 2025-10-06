import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlotingBar } from './floting-bar';

describe('FlotingBar', () => {
  let component: FlotingBar;
  let fixture: ComponentFixture<FlotingBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlotingBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlotingBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
