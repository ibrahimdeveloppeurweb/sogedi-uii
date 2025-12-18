import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteFraisPrimeComponent } from './note-frais-prime.component';

describe('NoteFraisPrimeComponent', () => {
  let component: NoteFraisPrimeComponent;
  let fixture: ComponentFixture<NoteFraisPrimeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteFraisPrimeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NoteFraisPrimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
