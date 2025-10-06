import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlimFooter } from './slim-footer';

describe('SlimFooter', () => {
  let component: SlimFooter;
  let fixture: ComponentFixture<SlimFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlimFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlimFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
