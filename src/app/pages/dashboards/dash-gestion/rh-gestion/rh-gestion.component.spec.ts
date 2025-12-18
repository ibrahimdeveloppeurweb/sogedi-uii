import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RhGestionComponent } from './rh-gestion.component';

describe('RhGestionComponent', () => {
  let component: RhGestionComponent;
  let fixture: ComponentFixture<RhGestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RhGestionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RhGestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
