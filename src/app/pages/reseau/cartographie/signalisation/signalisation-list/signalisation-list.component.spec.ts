import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalisationListComponent } from './signalisation-list.component';

describe('SignalisationListComponent', () => {
  let component: SignalisationListComponent;
  let fixture: ComponentFixture<SignalisationListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SignalisationListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SignalisationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
