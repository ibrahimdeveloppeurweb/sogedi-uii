import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CartographieShowComponent } from './cartographie-show.component';

describe('CartographieShowComponent', () => {
  let component: CartographieShowComponent;
  let fixture: ComponentFixture<CartographieShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CartographieShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CartographieShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
