import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LigneBudgetaireListComponent } from './ligne-budgetaire-list.component';

describe('LigneBudgetaireListComponent', () => {
  let component: LigneBudgetaireListComponent;
  let fixture: ComponentFixture<LigneBudgetaireListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LigneBudgetaireListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LigneBudgetaireListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
