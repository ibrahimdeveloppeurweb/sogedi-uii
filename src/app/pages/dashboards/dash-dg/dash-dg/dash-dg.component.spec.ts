import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashDgComponent } from './dash-dg.component';

describe('DashDgComponent', () => {
  let component: DashDgComponent;
  let fixture: ComponentFixture<DashDgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashDgComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashDgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
