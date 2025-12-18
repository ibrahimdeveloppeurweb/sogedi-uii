import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapItineraryManagerComponent } from './map-itinerary-manager.component';

describe('MapItineraryManagerComponent', () => {
  let component: MapItineraryManagerComponent;
  let fixture: ComponentFixture<MapItineraryManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapItineraryManagerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MapItineraryManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
