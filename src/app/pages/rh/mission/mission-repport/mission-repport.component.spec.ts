import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionRepportComponent } from './mission-repport.component';

describe('MissionRepportComponent', () => {
  let component: MissionRepportComponent;
  let fixture: ComponentFixture<MissionRepportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionRepportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MissionRepportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
