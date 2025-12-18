import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimatureAddComponent } from './primature-add.component';

describe('PrimatureAddComponent', () => {
  let component: PrimatureAddComponent;
  let fixture: ComponentFixture<PrimatureAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrimatureAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrimatureAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
