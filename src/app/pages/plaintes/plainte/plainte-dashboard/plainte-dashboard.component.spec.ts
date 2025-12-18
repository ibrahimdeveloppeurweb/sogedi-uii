import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlainteDashboardComponent } from './plainte-dashboard.component';

describe('PlainteDashboardComponent', () => {
  let component: PlainteDashboardComponent;
  let fixture: ComponentFixture<PlainteDashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlainteDashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlainteDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
