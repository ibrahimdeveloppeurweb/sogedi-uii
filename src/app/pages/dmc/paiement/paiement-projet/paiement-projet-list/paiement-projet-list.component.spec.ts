import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementProjetListComponent } from './paiement-projet-list.component';

describe('PaiementProjetListComponent', () => {
  let component: PaiementProjetListComponent;
  let fixture: ComponentFixture<PaiementProjetListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementProjetListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementProjetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
