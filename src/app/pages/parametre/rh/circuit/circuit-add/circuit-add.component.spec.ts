import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CircuitAddComponent } from './circuit-add.component';

describe('CircuitAddComponent', () => {
  let component: CircuitAddComponent;
  let fixture: ComponentFixture<CircuitAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CircuitAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CircuitAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
