import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriePlShowComponent } from './categorie-pl-show.component';

describe('CategoriePlShowComponent', () => {
  let component: CategoriePlShowComponent;
  let fixture: ComponentFixture<CategoriePlShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CategoriePlShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriePlShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
