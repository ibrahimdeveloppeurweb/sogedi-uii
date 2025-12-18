import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiplomeSelectionAddComponent } from './diplome-selection-add.component';

describe('DiplomeSelectionAddComponent', () => {
  let component: DiplomeSelectionAddComponent;
  let fixture: ComponentFixture<DiplomeSelectionAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiplomeSelectionAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DiplomeSelectionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
