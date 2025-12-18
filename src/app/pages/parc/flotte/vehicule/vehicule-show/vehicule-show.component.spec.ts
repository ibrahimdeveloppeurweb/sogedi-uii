import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiculeShowComponent } from './vehicule-show.component';

describe('VehiculeShowComponent', () => {
  let component: VehiculeShowComponent;
  let fixture: ComponentFixture<VehiculeShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehiculeShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VehiculeShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
