import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeGanttComponent } from './demande-gantt.component';

describe('DemandeGanttComponent', () => {
  let component: DemandeGanttComponent;
  let fixture: ComponentFixture<DemandeGanttComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandeGanttComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DemandeGanttComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
