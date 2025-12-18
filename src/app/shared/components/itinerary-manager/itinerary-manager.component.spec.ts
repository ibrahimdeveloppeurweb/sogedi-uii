import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItineraryManagerComponent } from './itinerary-manager.component';

describe('ItineraryManagerComponent', () => {
  let component: ItineraryManagerComponent;
  let fixture: ComponentFixture<ItineraryManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItineraryManagerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ItineraryManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
