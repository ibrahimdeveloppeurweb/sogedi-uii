import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanningBudgetAddComponent } from './planning-budget-add.component';

describe('PlanningBudgetAddComponent', () => {
  let component: PlanningBudgetAddComponent;
  let fixture: ComponentFixture<PlanningBudgetAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlanningBudgetAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanningBudgetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
