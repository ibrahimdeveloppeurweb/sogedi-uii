import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssuranceShowComponent } from './assurance-show.component';

describe('AssuranceShowComponent', () => {
  let component: AssuranceShowComponent;
  let fixture: ComponentFixture<AssuranceShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssuranceShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AssuranceShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
