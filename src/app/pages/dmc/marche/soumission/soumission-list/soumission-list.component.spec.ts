import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoumissionListComponent } from './soumission-list.component';

describe('SoumissionListComponent', () => {
  let component: SoumissionListComponent;
  let fixture: ComponentFixture<SoumissionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoumissionListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoumissionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
