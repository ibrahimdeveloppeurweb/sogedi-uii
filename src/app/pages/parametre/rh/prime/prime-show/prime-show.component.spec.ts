import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeShowComponent } from './prime-show.component';

describe('PrimeShowComponent', () => {
  let component: PrimeShowComponent;
  let fixture: ComponentFixture<PrimeShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrimeShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
