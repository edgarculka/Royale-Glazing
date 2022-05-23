import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConservatoriesComponent } from './conservatories.component';

describe('ConservatoriesComponent', () => {
  let component: ConservatoriesComponent;
  let fixture: ComponentFixture<ConservatoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConservatoriesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConservatoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
