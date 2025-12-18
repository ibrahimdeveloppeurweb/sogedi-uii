import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PagdsListComponent } from './pagds-list.component';

describe('PagdsListComponent', () => {
  let component: PagdsListComponent;
  let fixture: ComponentFixture<PagdsListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PagdsListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PagdsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
