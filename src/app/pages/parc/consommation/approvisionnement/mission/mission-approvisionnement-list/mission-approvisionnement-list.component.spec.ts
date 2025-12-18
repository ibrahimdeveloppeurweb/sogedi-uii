import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MissionApprovisionnementListComponent } from './mission-approvisionnement-list.component';


describe('MissionVehiculeListComponent', () => {
  let component: MissionApprovisionnementListComponent;
  let fixture: ComponentFixture<MissionApprovisionnementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MissionApprovisionnementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MissionApprovisionnementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
