import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConventionShowComponent } from './convention-show.component';

describe('ConventionShowComponent', () => {
  let component: ConventionShowComponent;
  let fixture: ComponentFixture<ConventionShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConventionShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConventionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
