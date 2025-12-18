import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ApprovisionnerMissionComponent } from './approvisionner-mission.component';

describe('ApprovisionnerMissionComponent', () => {
  let component: ApprovisionnerMissionComponent;
  let fixture: ComponentFixture<ApprovisionnerMissionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovisionnerMissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovisionnerMissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
