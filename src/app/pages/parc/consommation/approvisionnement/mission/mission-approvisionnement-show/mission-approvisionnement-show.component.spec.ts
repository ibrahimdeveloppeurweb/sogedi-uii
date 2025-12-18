import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionApprovisionnementShowComponent } from './mission-approvisionnement-show.component';

describe('MissionApprovisionnementShowComponent', () => {
  let component: MissionApprovisionnementShowComponent;
  let fixture: ComponentFixture<MissionApprovisionnementShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionApprovisionnementShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MissionApprovisionnementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
