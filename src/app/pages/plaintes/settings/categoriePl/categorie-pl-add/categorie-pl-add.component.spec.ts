import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriePlAddComponent } from './categorie-pl-add.component';

describe('CategoriePlAddComponent', () => {
  let component: CategoriePlAddComponent;
  let fixture: ComponentFixture<CategoriePlAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CategoriePlAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriePlAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
