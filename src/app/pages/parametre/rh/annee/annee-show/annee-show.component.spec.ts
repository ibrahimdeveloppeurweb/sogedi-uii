import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnneeShowComponent } from './annee-show.component';

describe('AnneeShowComponent', () => {
  let component: AnneeShowComponent;
  let fixture: ComponentFixture<AnneeShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnneeShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AnneeShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
