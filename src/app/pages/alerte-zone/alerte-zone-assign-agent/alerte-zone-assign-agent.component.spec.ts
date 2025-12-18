import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlerteZoneAssignAgentComponent } from './alerte-zone-assign-agent.component';

describe('AlerteZoneAssignAgentComponent', () => {
  let component: AlerteZoneAssignAgentComponent;
  let fixture: ComponentFixture<AlerteZoneAssignAgentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlerteZoneAssignAgentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlerteZoneAssignAgentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
