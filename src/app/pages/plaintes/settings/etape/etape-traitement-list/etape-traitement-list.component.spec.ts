import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EtapeTraitementListComponent } from './etape-traitement-list.component';

describe('EtapeTraitementListComponent', () => {
  let component: EtapeTraitementListComponent;
  let fixture: ComponentFixture<EtapeTraitementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EtapeTraitementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EtapeTraitementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
