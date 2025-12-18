import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbaordMissionComponent } from './dashbaord-mission.component';

describe('DashbaordMissionComponent', () => {
  let component: DashbaordMissionComponent;
  let fixture: ComponentFixture<DashbaordMissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbaordMissionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashbaordMissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
