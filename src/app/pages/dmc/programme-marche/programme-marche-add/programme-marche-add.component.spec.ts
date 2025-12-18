import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeMarcheAddComponent } from './programme-marche-add.component';

describe('ProgrammeMarcheAddComponent', () => {
  let component: ProgrammeMarcheAddComponent;
  let fixture: ComponentFixture<ProgrammeMarcheAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProgrammeMarcheAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgrammeMarcheAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
