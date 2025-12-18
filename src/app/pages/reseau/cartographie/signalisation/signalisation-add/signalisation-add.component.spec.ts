import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalisationAddComponent } from './signalisation-add.component';

describe('SignalisationAddComponent', () => {
  let component: SignalisationAddComponent;
  let fixture: ComponentFixture<SignalisationAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SignalisationAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SignalisationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
