import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementCarburantAddComponent } from './paiement-carburant-add.component';

describe('PaiementCarburantAddComponent', () => {
  let component: PaiementCarburantAddComponent;
  let fixture: ComponentFixture<PaiementCarburantAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementCarburantAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementCarburantAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
