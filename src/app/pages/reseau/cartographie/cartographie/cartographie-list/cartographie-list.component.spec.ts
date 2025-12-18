import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CartographieListComponent } from './cartographie-list.component';

describe('CartographieListComponent', () => {
  let component: CartographieListComponent;
  let fixture: ComponentFixture<CartographieListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CartographieListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CartographieListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
