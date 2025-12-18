import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteCarburantAddComponent } from './carte-carburant-add.component';

describe('CarteCarburantAddComponent', () => {
  let component: CarteCarburantAddComponent;
  let fixture: ComponentFixture<CarteCarburantAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarteCarburantAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CarteCarburantAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
