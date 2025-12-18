import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveillanceAddComponent } from './surveillance-add.component';

describe('SurveillanceAddComponent', () => {
  let component: SurveillanceAddComponent;
  let fixture: ComponentFixture<SurveillanceAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SurveillanceAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SurveillanceAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
