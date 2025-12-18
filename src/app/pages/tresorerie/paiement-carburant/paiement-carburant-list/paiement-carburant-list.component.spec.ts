import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementCarburantListComponent } from './paiement-carburant-list.component';

describe('PaiementCarburantListComponent', () => {
  let component: PaiementCarburantListComponent;
  let fixture: ComponentFixture<PaiementCarburantListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementCarburantListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementCarburantListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
