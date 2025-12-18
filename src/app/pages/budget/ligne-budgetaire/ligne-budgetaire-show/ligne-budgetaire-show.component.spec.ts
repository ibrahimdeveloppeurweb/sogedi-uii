import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LigneBudgetaireShowComponent } from './ligne-budgetaire-show.component';

describe('LigneBudgetaireShowComponent', () => {
  let component: LigneBudgetaireShowComponent;
  let fixture: ComponentFixture<LigneBudgetaireShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LigneBudgetaireShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LigneBudgetaireShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
