import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReparationShowComponent } from './reparation-show.component';

describe('ReparationShowComponent', () => {
  let component: ReparationShowComponent;
  let fixture: ComponentFixture<ReparationShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReparationShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReparationShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
