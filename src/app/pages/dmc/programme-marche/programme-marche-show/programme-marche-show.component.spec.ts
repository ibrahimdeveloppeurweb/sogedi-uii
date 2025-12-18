import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeMarcheShowComponent } from './programme-marche-show.component';

describe('ProgrammeMarcheShowComponent', () => {
  let component: ProgrammeMarcheShowComponent;
  let fixture: ComponentFixture<ProgrammeMarcheShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProgrammeMarcheShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgrammeMarcheShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
