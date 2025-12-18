import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetConsultComponent } from './budget-consult.component';

describe('BudgetConsultComponent', () => {
  let component: BudgetConsultComponent;
  let fixture: ComponentFixture<BudgetConsultComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BudgetConsultComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BudgetConsultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
