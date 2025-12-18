import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceMotifShowComponent } from './absence-motif-show.component';

describe('AbsenceMotifShowComponent', () => {
  let component: AbsenceMotifShowComponent;
  let fixture: ComponentFixture<AbsenceMotifShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AbsenceMotifShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AbsenceMotifShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
