import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TrafficAddComponent } from './traffic-add.component';

describe('TrafficAddComponent', () => {
  let component: TrafficAddComponent;
  let fixture: ComponentFixture<TrafficAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TrafficAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TrafficAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
