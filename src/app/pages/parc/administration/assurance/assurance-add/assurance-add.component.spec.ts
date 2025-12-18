import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssuranceAddComponent } from './assurance-add.component';

describe('AssuranceAddComponent', () => {
  let component: AssuranceAddComponent;
  let fixture: ComponentFixture<AssuranceAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssuranceAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AssuranceAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
