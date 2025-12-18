import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContratResilieComponent } from './contrat-resilie.component';

describe('ContratResilieComponent', () => {
  let component: ContratResilieComponent;
  let fixture: ComponentFixture<ContratResilieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContratResilieComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContratResilieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
