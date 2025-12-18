import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FicheHebdomadaireComponent } from './fiche-hebdomadaire.component';

describe('FicheHebdomadaireComponent', () => {
  let component: FicheHebdomadaireComponent;
  let fixture: ComponentFixture<FicheHebdomadaireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FicheHebdomadaireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FicheHebdomadaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
