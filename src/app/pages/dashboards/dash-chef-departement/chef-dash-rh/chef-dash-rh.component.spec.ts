import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChefDashRhComponent } from './chef-dash-rh.component';

describe('ChefDashRhComponent', () => {
  let component: ChefDashRhComponent;
  let fixture: ComponentFixture<ChefDashRhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefDashRhComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChefDashRhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
