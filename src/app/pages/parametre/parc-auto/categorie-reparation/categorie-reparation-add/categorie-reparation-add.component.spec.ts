import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieReparationAddComponent } from './categorie-reparation-add.component';

describe('CategorieReparationAddComponent', () => {
  let component: CategorieReparationAddComponent;
  let fixture: ComponentFixture<CategorieReparationAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CategorieReparationAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CategorieReparationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
