import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EtapeTraitementAddComponent } from './etape-traitement-add.component';

describe('EtapeTraitementAddComponent', () => {
  let component: EtapeTraitementAddComponent;
  let fixture: ComponentFixture<EtapeTraitementAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EtapeTraitementAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EtapeTraitementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
