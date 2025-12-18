import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieShowComponent } from './categorie-show.component';

describe('CategorieShowComponent', () => {
  let component: CategorieShowComponent;
  let fixture: ComponentFixture<CategorieShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CategorieShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CategorieShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
