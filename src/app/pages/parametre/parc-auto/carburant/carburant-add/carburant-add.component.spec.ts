import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarburantAddComponent } from './carburant-add.component';

describe('CarburantAddComponent', () => {
  let component: CarburantAddComponent;
  let fixture: ComponentFixture<CarburantAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarburantAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CarburantAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
