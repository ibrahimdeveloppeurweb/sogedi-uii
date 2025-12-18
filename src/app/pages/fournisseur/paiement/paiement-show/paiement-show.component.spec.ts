import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementShowComponent } from './paiement-show.component';

describe('PaiementShowComponent', () => {
  let component: PaiementShowComponent;
  let fixture: ComponentFixture<PaiementShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
