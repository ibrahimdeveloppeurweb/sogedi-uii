import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeTachesComponent } from './programme-taches.component';

describe('ProgrammeTachesComponent', () => {
  let component: ProgrammeTachesComponent;
  let fixture: ComponentFixture<ProgrammeTachesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgrammeTachesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgrammeTachesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
