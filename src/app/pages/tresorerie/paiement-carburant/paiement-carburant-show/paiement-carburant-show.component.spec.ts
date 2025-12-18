import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementCarburantShowComponent } from './paiement-carburant-show.component';

describe('PaiementCarburantShowComponent', () => {
  let component: PaiementCarburantShowComponent;
  let fixture: ComponentFixture<PaiementCarburantShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementCarburantShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementCarburantShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
