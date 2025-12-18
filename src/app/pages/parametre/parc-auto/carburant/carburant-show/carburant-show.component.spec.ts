import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CarburantShowComponent } from './carburant-show.component';

describe('CarburantShowComponent', () => {
  let component: CarburantShowComponent;
  let fixture: ComponentFixture<CarburantShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CarburantShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CarburantShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
