import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveillanceShowComponent } from './surveillance-show.component';

describe('SurveillanceShowComponent', () => {
  let component: SurveillanceShowComponent;
  let fixture: ComponentFixture<SurveillanceShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SurveillanceShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SurveillanceShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
