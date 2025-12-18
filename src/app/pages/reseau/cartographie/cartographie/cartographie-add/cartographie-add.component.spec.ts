import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CartographieAddComponent } from './cartographie-add.component';

describe('CartographieAddComponent', () => {
  let component: CartographieAddComponent;
  let fixture: ComponentFixture<CartographieAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CartographieAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CartographieAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
