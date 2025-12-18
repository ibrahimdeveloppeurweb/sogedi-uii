import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BordereauPrixAddComponent } from './bordereau-prix-add.component';

describe('BordereauPrixAddComponent', () => {
  let component: BordereauPrixAddComponent;
  let fixture: ComponentFixture<BordereauPrixAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BordereauPrixAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BordereauPrixAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
