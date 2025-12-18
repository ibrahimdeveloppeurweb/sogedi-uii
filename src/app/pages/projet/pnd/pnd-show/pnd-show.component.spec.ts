import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PndShowComponent } from './pnd-show.component';

describe('PndShowComponent', () => {
  let component: PndShowComponent;
  let fixture: ComponentFixture<PndShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PndShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PndShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
