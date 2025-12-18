import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiplomeSelectionListComponent } from './diplome-selection-list.component';

describe('DiplomeSelectionListComponent', () => {
  let component: DiplomeSelectionListComponent;
  let fixture: ComponentFixture<DiplomeSelectionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiplomeSelectionListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DiplomeSelectionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
