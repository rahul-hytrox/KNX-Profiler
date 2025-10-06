import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeveloperStuff } from './developer-stuff';

describe('DeveloperStuff', () => {
  let component: DeveloperStuff;
  let fixture: ComponentFixture<DeveloperStuff>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeveloperStuff]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeveloperStuff);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
