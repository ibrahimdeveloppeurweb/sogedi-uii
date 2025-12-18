import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarchePlanningComponent } from './marche-planning.component';

describe('MarchePlanningComponent', () => {
  let component: MarchePlanningComponent;
  let fixture: ComponentFixture<MarchePlanningComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarchePlanningComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarchePlanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
