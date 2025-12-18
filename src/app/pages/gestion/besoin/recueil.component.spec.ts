import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RecueilCompenent } from './recueil.component';

describe('RecueilCompenent', () => {
  let component: RecueilCompenent;
  let fixture: ComponentFixture<RecueilCompenent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RecueilCompenent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecueilCompenent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
