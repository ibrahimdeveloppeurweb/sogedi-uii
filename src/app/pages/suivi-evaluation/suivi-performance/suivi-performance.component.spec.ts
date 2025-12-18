import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SuiviPerformanceComponent } from './suivi-performance.component';

describe('SuiviPerformanceComponent', () => {
  let component: SuiviPerformanceComponent;
  let fixture: ComponentFixture<SuiviPerformanceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SuiviPerformanceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SuiviPerformanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
