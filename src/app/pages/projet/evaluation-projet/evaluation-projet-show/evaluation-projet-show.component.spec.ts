import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluationProjetShowComponent } from './evaluation-projet-show.component';

describe('EvaluationProjetShowComponent', () => {
  let component: EvaluationProjetShowComponent;
  let fixture: ComponentFixture<EvaluationProjetShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EvaluationProjetShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EvaluationProjetShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
