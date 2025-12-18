import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoumissionShowComponent } from './soumission-show.component';

describe('SoumissionShowComponent', () => {
  let component: SoumissionShowComponent;
  let fixture: ComponentFixture<SoumissionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoumissionShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoumissionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
