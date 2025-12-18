import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeCategorieListComponent } from './prime-categorie-list.component';

describe('PrimeCategorieListComponent', () => {
  let component: PrimeCategorieListComponent;
  let fixture: ComponentFixture<PrimeCategorieListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeCategorieListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrimeCategorieListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
