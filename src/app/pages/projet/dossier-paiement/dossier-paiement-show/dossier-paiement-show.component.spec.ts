import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DossierPaiementShowComponent } from './dossier-paiement-show.component';

describe('DossierPaiementShowComponent', () => {
  let component: DossierPaiementShowComponent;
  let fixture: ComponentFixture<DossierPaiementShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DossierPaiementShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DossierPaiementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
