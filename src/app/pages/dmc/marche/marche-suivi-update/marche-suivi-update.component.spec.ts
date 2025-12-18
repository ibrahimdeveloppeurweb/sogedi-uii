import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheSuiviUpdateComponent } from './marche-suivi-update.component';

describe('MarcheSuiviUpdateComponent', () => {
  let component: MarcheSuiviUpdateComponent;
  let fixture: ComponentFixture<MarcheSuiviUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheSuiviUpdateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheSuiviUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
