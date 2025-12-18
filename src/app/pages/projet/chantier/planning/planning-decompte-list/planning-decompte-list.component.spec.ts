import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanningDecompteListComponent } from './planning-decompte-list.component';

describe('PlanningDecompteListComponent', () => {
  let component: PlanningDecompteListComponent;
  let fixture: ComponentFixture<PlanningDecompteListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanningDecompteListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlanningDecompteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
