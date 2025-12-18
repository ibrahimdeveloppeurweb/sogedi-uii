import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeListOneComponent } from './demande-list-one.component';

describe('DemandeListOneComponent', () => {
  let component: DemandeListOneComponent;
  let fixture: ComponentFixture<DemandeListOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DemandeListOneComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DemandeListOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
