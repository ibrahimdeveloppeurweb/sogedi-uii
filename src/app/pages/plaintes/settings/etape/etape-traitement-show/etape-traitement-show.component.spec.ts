import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EtapeTraitementShowComponent } from './etape-traitement-show.component';

describe('EtapeTraitementShowComponent', () => {
  let component: EtapeTraitementShowComponent;
  let fixture: ComponentFixture<EtapeTraitementShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EtapeTraitementShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EtapeTraitementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
