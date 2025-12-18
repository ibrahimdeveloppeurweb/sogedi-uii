import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PivotgridComponent } from './pivotgrid.component';

describe('PivotgridComponent', () => {
  let component: PivotgridComponent;
  let fixture: ComponentFixture<PivotgridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PivotgridComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PivotgridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
