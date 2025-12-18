import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaracteristiquePlAddComponent } from './caracteristique-pl-add.component';

describe('CaracteristiquePlAddComponent', () => {
  let component: CaracteristiquePlAddComponent;
  let fixture: ComponentFixture<CaracteristiquePlAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaracteristiquePlAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaracteristiquePlAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
