import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevisAddComponent } from './devis-add.component';

describe('DevisAddComponent', () => {
  let component: DevisAddComponent;
  let fixture: ComponentFixture<DevisAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevisAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DevisAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
