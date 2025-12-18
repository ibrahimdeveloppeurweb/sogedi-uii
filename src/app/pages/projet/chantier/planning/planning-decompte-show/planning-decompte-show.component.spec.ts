import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanningDecompteShowComponent } from './planning-decompte-show.component';

describe('PlanningDecompteShowComponent', () => {
  let component: PlanningDecompteShowComponent;
  let fixture: ComponentFixture<PlanningDecompteShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanningDecompteShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlanningDecompteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
