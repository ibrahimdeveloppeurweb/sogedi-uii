import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeAddComponent } from './prime-add.component';

describe('PrimeAddComponent', () => {
  let component: PrimeAddComponent;
  let fixture: ComponentFixture<PrimeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrimeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
