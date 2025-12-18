import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeShowComponent } from './programme-show.component';

describe('ProgrammeShowComponent', () => {
  let component: ProgrammeShowComponent;
  let fixture: ComponentFixture<ProgrammeShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProgrammeShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgrammeShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
