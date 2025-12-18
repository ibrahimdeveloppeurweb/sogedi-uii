import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionRisqueComponent } from './mission-risque.component';

describe('MissionRisqueComponent', () => {
  let component: MissionRisqueComponent;
  let fixture: ComponentFixture<MissionRisqueComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MissionRisqueComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MissionRisqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
