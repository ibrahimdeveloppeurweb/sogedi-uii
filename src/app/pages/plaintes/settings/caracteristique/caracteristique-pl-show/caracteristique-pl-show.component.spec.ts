import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaracteristiquePlShowComponent } from './caracteristique-pl-show.component';

describe('CaracteristiquePlShowComponent', () => {
  let component: CaracteristiquePlShowComponent;
  let fixture: ComponentFixture<CaracteristiquePlShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaracteristiquePlShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaracteristiquePlShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
