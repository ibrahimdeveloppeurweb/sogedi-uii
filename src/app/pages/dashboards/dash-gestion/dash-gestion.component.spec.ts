import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashGestionComponent } from './dash-gestion.component';

describe('DashGestionComponent', () => {
  let component: DashGestionComponent;
  let fixture: ComponentFixture<DashGestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashGestionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashGestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
