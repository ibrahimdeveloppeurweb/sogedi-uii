import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DqListComponent } from './dq-list.component';

describe('DqListComponent', () => {
  let component: DqListComponent;
  let fixture: ComponentFixture<DqListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DqListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DqListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
