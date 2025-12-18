import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPlanComptableComponent } from './edit-plan-comptable.component';

describe('EditPlanComptableComponent', () => {
  let component: EditPlanComptableComponent;
  let fixture: ComponentFixture<EditPlanComptableComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditPlanComptableComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditPlanComptableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
