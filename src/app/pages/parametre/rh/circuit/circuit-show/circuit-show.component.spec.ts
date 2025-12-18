import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CircuitShowComponent } from './circuit-show.component';

describe('CircuitShowComponent', () => {
  let component: CircuitShowComponent;
  let fixture: ComponentFixture<CircuitShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CircuitShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CircuitShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
