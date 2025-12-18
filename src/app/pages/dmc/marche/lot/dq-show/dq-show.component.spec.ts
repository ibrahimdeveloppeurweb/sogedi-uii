import { ComponentFixture, TestBed } from '@angular/core/testing';

import {DqShowComponent} from './dq-show.component';

describe('DqShowComponent', () => {
  let component: DqShowComponent;
  let fixture: ComponentFixture<DqShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DqShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DqShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
