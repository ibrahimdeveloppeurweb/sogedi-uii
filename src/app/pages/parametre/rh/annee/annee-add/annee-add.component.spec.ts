import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnneeAddComponent } from './annee-add.component';

describe('AnneeAddComponent', () => {
  let component: AnneeAddComponent;
  let fixture: ComponentFixture<AnneeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnneeAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AnneeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
