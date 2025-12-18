import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefDashMissionComponent } from './chef-dash-mission.component';

describe('ChefDashMissionComponent', () => {
  let component: ChefDashMissionComponent;
  let fixture: ComponentFixture<ChefDashMissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefDashMissionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChefDashMissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
