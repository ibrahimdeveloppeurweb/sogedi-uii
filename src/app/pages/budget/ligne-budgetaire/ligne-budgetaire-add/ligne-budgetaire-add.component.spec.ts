import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LigneBudgetaireAddComponent } from './ligne-budgetaire-add.component';

describe('LigneBudgetaireAddComponent', () => {
  let component: LigneBudgetaireAddComponent;
  let fixture: ComponentFixture<LigneBudgetaireAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LigneBudgetaireAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LigneBudgetaireAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
