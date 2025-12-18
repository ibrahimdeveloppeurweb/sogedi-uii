import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlerteZoneListComponent } from './alerte-zone-list.component';

describe('AlerteZoneListComponent', () => {
  let component: AlerteZoneListComponent;
  let fixture: ComponentFixture<AlerteZoneListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlerteZoneListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlerteZoneListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
