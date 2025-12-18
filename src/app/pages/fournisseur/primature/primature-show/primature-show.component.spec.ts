import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimatureShowComponent } from './primature-show.component';

describe('PrimatureShowComponent', () => {
  let component: PrimatureShowComponent;
  let fixture: ComponentFixture<PrimatureShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrimatureShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrimatureShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
