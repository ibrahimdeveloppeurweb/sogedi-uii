import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionRapportComponent } from './mission-rapport.component';

describe('MissionRapportComponent', () => {
  let component: MissionRapportComponent;
  let fixture: ComponentFixture<MissionRapportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionRapportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MissionRapportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
