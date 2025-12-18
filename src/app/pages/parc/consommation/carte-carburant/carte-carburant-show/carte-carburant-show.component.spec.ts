import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteCarburantShowComponent } from './carte-carburant-show.component';

describe('CarteCarburantShowComponent', () => {
  let component: CarteCarburantShowComponent;
  let fixture: ComponentFixture<CarteCarburantShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarteCarburantShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CarteCarburantShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
