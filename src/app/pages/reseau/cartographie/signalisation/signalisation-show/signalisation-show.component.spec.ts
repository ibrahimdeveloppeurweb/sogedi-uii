import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalisationShowComponent } from './signalisation-show.component';

describe('SignalisationShowComponent', () => {
  let component: SignalisationShowComponent;
  let fixture: ComponentFixture<SignalisationShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SignalisationShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SignalisationShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
