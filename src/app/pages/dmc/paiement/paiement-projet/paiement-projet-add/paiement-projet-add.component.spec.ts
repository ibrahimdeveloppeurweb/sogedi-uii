import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementProjetAddComponent } from './paiement-projet-add.component';

describe('PaiementProjetAddComponent', () => {
  let component: PaiementProjetAddComponent;
  let fixture: ComponentFixture<PaiementProjetAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementProjetAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementProjetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
