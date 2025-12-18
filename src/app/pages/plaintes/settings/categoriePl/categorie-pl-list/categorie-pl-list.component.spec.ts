import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriePlListComponent } from './categorie-pl-list.component';

describe('CategoriePlListComponent', () => {
  let component: CategoriePlListComponent;
  let fixture: ComponentFixture<CategoriePlListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CategoriePlListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriePlListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
