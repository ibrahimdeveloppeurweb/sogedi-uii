import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlerteZoneShowComponent } from './alerte-zone-show.component';

describe('AlerteZoneShowComponent', () => {
  let component: AlerteZoneShowComponent;
  let fixture: ComponentFixture<AlerteZoneShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlerteZoneShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlerteZoneShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
