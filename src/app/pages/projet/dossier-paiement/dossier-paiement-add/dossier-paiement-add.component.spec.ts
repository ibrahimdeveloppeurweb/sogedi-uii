import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DossierPaiementAddComponent } from './dossier-paiement-add.component';

describe('DossierPaiementAddComponent', () => {
  let component: DossierPaiementAddComponent;
  let fixture: ComponentFixture<DossierPaiementAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DossierPaiementAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DossierPaiementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
