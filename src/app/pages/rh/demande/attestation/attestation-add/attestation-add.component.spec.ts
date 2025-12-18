import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttestationAddComponent } from './attestation-add.component';

describe('AttestationAddComponent', () => {
  let component: AttestationAddComponent;
  let fixture: ComponentFixture<AttestationAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttestationAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AttestationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
