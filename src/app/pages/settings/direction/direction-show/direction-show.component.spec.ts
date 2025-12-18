import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectionShowComponent } from './direction-show.component';

describe('DirectionShowComponent', () => {
  let component: DirectionShowComponent;
  let fixture: ComponentFixture<DirectionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectionShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DirectionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
