import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionGestionComponent } from './mission-gestion.component';

describe('MissionGestionComponent', () => {
  let component: MissionGestionComponent;
  let fixture: ComponentFixture<MissionGestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionGestionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MissionGestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
