import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PerformanceMatricielleComponent } from './performance-matricielle.component';

describe('PerformanceMatricielleComponent', () => {
  let component: PerformanceMatricielleComponent;
  let fixture: ComponentFixture<PerformanceMatricielleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PerformanceMatricielleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PerformanceMatricielleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
