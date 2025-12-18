import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BordereauPrixShowComponent } from './bordereau-prix-show.component';

describe('BordereauPrixShowComponent', () => {
  let component: BordereauPrixShowComponent;
  let fixture: ComponentFixture<BordereauPrixShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BordereauPrixShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BordereauPrixShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
