import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceMotifAddComponent } from './absence-motif-add.component';

describe('AbsenceMotifAddComponent', () => {
  let component: AbsenceMotifAddComponent;
  let fixture: ComponentFixture<AbsenceMotifAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AbsenceMotifAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AbsenceMotifAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
