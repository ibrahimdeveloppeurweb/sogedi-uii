import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiplomeSelectionShowComponent } from './diplome-selection-show.component';

describe('DiplomeSelectionShowComponent', () => {
  let component: DiplomeSelectionShowComponent;
  let fixture: ComponentFixture<DiplomeSelectionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiplomeSelectionShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DiplomeSelectionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
