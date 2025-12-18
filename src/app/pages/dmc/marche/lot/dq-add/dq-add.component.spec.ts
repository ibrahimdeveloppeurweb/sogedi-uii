import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DqAddComponent } from './dq-add.component';

describe('DqAddComponent', () => {
  let component: DqAddComponent;
  let fixture: ComponentFixture<DqAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DqAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DqAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
