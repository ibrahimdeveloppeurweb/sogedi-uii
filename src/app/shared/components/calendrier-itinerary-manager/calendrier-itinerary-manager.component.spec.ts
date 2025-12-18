import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalendrierItineraryManagerComponent } from './calendrier-itinerary-manager.component';

describe('CalendrierItineraryManagerComponent', () => {
  let component: CalendrierItineraryManagerComponent;
  let fixture: ComponentFixture<CalendrierItineraryManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendrierItineraryManagerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CalendrierItineraryManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
