import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionPaiementListComponent } from './mission-paiement-list.component';

describe('MissionPaiementListComponent', () => {
  let component: MissionPaiementListComponent;
  let fixture: ComponentFixture<MissionPaiementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MissionPaiementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MissionPaiementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
