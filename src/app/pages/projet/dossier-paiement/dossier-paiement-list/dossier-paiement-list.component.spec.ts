import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DossierPaiementListComponent } from './dossier-paiement-list.component';

describe('DossierPaiementListComponent', () => {
  let component: DossierPaiementListComponent;
  let fixture: ComponentFixture<DossierPaiementListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DossierPaiementListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DossierPaiementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
