import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementItemComponent } from './paiement-item.component';

describe('PaiementItemComponent', () => {
  let component: PaiementItemComponent;
  let fixture: ComponentFixture<PaiementItemComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementItemComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
