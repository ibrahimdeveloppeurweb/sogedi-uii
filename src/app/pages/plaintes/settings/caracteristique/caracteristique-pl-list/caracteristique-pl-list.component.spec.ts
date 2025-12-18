import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaracteristiquePlListComponent } from './caracteristique-pl-list.component';

describe('CaracteristiquePlListComponent', () => {
  let component: CaracteristiquePlListComponent;
  let fixture: ComponentFixture<CaracteristiquePlListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaracteristiquePlListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaracteristiquePlListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
