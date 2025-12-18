import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementMissionShowComponent } from './paiement-mission-show.component';

describe('PaiementMissionShowComponent', () => {
  let component: PaiementMissionShowComponent;
  let fixture: ComponentFixture<PaiementMissionShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementMissionShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementMissionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
