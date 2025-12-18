import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieReparationListComponent } from './categorie-reparation-list.component';

describe('CategorieReparationListComponent', () => {
  let component: CategorieReparationListComponent;
  let fixture: ComponentFixture<CategorieReparationListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CategorieReparationListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CategorieReparationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
