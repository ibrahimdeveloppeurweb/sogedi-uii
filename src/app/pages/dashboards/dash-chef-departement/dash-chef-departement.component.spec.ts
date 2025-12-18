import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashChefDepartementComponent } from './dash-chef-departement.component';

describe('DashChefDepartementComponent', () => {
  let component: DashChefDepartementComponent;
  let fixture: ComponentFixture<DashChefDepartementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashChefDepartementComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashChefDepartementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
