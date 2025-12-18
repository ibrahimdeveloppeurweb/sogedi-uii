import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BordereauPrixListComponent } from './bordereau-prix-list.component';

describe('BordereauPrixListComponent', () => {
  let component: BordereauPrixListComponent;
  let fixture: ComponentFixture<BordereauPrixListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BordereauPrixListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BordereauPrixListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
