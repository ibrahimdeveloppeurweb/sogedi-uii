import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcShowComponent } from './parc-show.component';

describe('ParcShowComponent', () => {
  let component: ParcShowComponent;
  let fixture: ComponentFixture<ParcShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParcShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ParcShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
