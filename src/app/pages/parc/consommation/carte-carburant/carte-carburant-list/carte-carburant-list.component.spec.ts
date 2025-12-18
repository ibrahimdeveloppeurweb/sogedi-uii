import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteCarburantListComponent } from './carte-carburant-list.component';

describe('CarteCarburantListComponent', () => {
  let component: CarteCarburantListComponent;
  let fixture: ComponentFixture<CarteCarburantListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarteCarburantListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CarteCarburantListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
