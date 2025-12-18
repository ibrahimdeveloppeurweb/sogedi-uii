import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeCategorieShowComponent } from './prime-categorie-show.component';

describe('PrimeCategorieShowComponent', () => {
  let component: PrimeCategorieShowComponent;
  let fixture: ComponentFixture<PrimeCategorieShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeCategorieShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrimeCategorieShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
