import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementMissionListComponent } from './paiement-mission-list.component';

describe('PaiementMissionListComponent', () => {
  let component: PaiementMissionListComponent;
  let fixture: ComponentFixture<PaiementMissionListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementMissionListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementMissionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
