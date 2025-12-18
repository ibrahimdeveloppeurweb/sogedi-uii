import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeCategorieAddComponent } from './prime-categorie-add.component';

describe('PrimeCategorieAddComponent', () => {
  let component: PrimeCategorieAddComponent;
  let fixture: ComponentFixture<PrimeCategorieAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeCategorieAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrimeCategorieAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
