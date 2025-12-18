import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheSuiviShowComponent } from './marche-suivi-show.component';

describe('MarcheSuiviShowComponent', () => {
  let component: MarcheSuiviShowComponent;
  let fixture: ComponentFixture<MarcheSuiviShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheSuiviShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheSuiviShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
