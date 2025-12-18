import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceMotifListComponent } from './absence-motif-list.component';

describe('AbsenceMotifListComponent', () => {
  let component: AbsenceMotifListComponent;
  let fixture: ComponentFixture<AbsenceMotifListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AbsenceMotifListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AbsenceMotifListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
