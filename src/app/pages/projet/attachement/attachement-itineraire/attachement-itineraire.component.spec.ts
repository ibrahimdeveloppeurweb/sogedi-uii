import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachementItineraireComponent } from './attachement-itineraire.component';

describe('AttachementItineraireComponent', () => {
  let component: AttachementItineraireComponent;
  let fixture: ComponentFixture<AttachementItineraireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttachementItineraireComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AttachementItineraireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
