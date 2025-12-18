import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeAddComponent } from './programme-add.component';

describe('ProgrammeAddComponent', () => {
  let component: ProgrammeAddComponent;
  let fixture: ComponentFixture<ProgrammeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProgrammeAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProgrammeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
