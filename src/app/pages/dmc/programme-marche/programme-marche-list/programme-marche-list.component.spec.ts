import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammeMarcheListComponent } from './programme-marche-list.component';

describe('ProgrammeMarcheListComponent', () => {
  let component: ProgrammeMarcheListComponent;
  let fixture: ComponentFixture<ProgrammeMarcheListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProgrammeMarcheListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgrammeMarcheListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
