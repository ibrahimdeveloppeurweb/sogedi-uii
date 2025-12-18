import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteTraitementListComponent } from './note-traitement-list.component';

describe('NoteTraitementListComponent', () => {
  let component: NoteTraitementListComponent;
  let fixture: ComponentFixture<NoteTraitementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NoteTraitementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NoteTraitementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
