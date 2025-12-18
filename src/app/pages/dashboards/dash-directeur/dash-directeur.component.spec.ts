import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashDirecteurComponent } from './dash-directeur.component';

describe('DashDirecteurComponent', () => {
  let component: DashDirecteurComponent;
  let fixture: ComponentFixture<DashDirecteurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashDirecteurComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashDirecteurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
