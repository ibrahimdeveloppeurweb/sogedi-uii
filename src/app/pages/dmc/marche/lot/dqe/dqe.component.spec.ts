import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DqeComponent } from './dqe.component';

describe('DqeComponent', () => {
  let component: DqeComponent;
  let fixture: ComponentFixture<DqeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DqeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DqeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
