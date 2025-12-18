import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementMissionAddComponent } from './paiement-mission-add.component';

describe('PaiementMissionAddComponent', () => {
  let component: PaiementMissionAddComponent;
  let fixture: ComponentFixture<PaiementMissionAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementMissionAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementMissionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
