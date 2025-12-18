import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetDirecteurComponent } from './projet-directeur.component';

describe('ProjetDirecteurComponent', () => {
  let component: ProjetDirecteurComponent;
  let fixture: ComponentFixture<ProjetDirecteurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetDirecteurComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProjetDirecteurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
