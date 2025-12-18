import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReparationAddComponent } from './reparation-add.component';

describe('ReparationAddComponent', () => {
  let component: ReparationAddComponent;
  let fixture: ComponentFixture<ReparationAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReparationAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReparationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
