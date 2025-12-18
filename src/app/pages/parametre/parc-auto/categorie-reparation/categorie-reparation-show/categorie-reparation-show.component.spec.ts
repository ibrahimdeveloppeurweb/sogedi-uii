import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieReparationShowComponent } from './categorie-reparation-show.component';

describe('CategorieReparationShowComponent', () => {
  let component: CategorieReparationShowComponent;
  let fixture: ComponentFixture<CategorieReparationShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CategorieReparationShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CategorieReparationShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
