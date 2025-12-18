import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanningDecompteAddComponent } from './planning-decompte-add.component';

describe('PlanningDecompteAddComponent', () => {
  let component: PlanningDecompteAddComponent;
  let fixture: ComponentFixture<PlanningDecompteAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanningDecompteAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlanningDecompteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
