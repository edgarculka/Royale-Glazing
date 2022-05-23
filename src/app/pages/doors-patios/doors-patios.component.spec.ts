import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoorsPatiosComponent } from './doors-patios.component';

describe('DoorsPatiosComponent', () => {
  let component: DoorsPatiosComponent;
  let fixture: ComponentFixture<DoorsPatiosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoorsPatiosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoorsPatiosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
