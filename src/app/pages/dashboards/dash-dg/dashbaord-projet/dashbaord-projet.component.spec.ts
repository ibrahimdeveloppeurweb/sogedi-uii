import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbaordProjetComponent } from './dashbaord-projet.component';

describe('DashbaordProjetComponent', () => {
  let component: DashbaordProjetComponent;
  let fixture: ComponentFixture<DashbaordProjetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbaordProjetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashbaordProjetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
