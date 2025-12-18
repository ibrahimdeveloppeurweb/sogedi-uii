import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceptionShowComponent } from './reception-show.component';

describe('ReceptionShowComponent', () => {
  let component: ReceptionShowComponent;
  let fixture: ComponentFixture<ReceptionShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReceptionShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceptionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
