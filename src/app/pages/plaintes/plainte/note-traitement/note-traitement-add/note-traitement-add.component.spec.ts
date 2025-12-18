import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteTraitementAddComponent } from './note-traitement-add.component';

describe('NoteTraitementAddComponent', () => {
  let component: NoteTraitementAddComponent;
  let fixture: ComponentFixture<NoteTraitementAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NoteTraitementAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NoteTraitementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
