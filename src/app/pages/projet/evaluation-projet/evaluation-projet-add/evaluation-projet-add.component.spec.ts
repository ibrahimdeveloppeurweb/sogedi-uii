import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluationProjetAddComponent } from './evaluation-projet-add.component';

describe('EvaluationProjetAddComponent', () => {
  let component: EvaluationProjetAddComponent;
  let fixture: ComponentFixture<EvaluationProjetAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EvaluationProjetAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EvaluationProjetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
