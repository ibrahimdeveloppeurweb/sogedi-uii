import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttestationListComponent } from './attestation-list.component';

describe('AttestationListComponent', () => {
  let component: AttestationListComponent;
  let fixture: ComponentFixture<AttestationListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttestationListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AttestationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
