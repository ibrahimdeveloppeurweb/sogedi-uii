import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionShowComponent } from './mission-show.component';

describe('MissionShowComponent', () => {
  let component: MissionShowComponent;
  let fixture: ComponentFixture<MissionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MissionShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MissionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
