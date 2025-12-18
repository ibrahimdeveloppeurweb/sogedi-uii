import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlerteZoneMapComponent } from './alerte-zone-map.component';

describe('AlerteZoneMapComponent', () => {
  let component: AlerteZoneMapComponent;
  let fixture: ComponentFixture<AlerteZoneMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlerteZoneMapComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlerteZoneMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
