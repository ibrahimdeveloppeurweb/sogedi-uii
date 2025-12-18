import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PagdsAddComponent } from './pagds-add.component';

describe('PagdsAddComponent', () => {
  let component: PagdsAddComponent;
  let fixture: ComponentFixture<PagdsAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PagdsAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PagdsAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
