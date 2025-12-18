import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlerteZoneAddComponent } from './alerte-zone-add.component';

describe('AlerteZoneAddComponent', () => {
  let component: AlerteZoneAddComponent;
  let fixture: ComponentFixture<AlerteZoneAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlerteZoneAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlerteZoneAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
