import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementProjetShowComponent } from './paiement-projet-show.component';

describe('PaiementProjetShowComponent', () => {
  let component: PaiementProjetShowComponent;
  let fixture: ComponentFixture<PaiementProjetShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementProjetShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementProjetShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
