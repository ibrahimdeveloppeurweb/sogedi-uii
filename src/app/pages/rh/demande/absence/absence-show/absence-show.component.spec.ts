import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceShowComponent } from './absence-show.component';

describe('AbsenceShowComponent', () => {
  let component: AbsenceShowComponent;
  let fixture: ComponentFixture<AbsenceShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbsenceShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AbsenceShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
