import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanningBudgetListComponent } from './planning-budget-list.component';

describe('PlanningBudgetListComponent', () => {
  let component: PlanningBudgetListComponent;
  let fixture: ComponentFixture<PlanningBudgetListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlanningBudgetListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanningBudgetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
