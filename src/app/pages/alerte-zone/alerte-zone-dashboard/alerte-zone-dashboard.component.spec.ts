import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlerteZoneDashboardComponent } from './alerte-zone-dashboard.component';

describe('AlerteZoneDashboardComponent', () => {
  let component: AlerteZoneDashboardComponent;
  let fixture: ComponentFixture<AlerteZoneDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlerteZoneDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlerteZoneDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
