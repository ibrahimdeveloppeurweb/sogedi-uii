import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TrafficShowComponent } from './traffic-show.component';

describe('TrafficShowComponent', () => {
  let component: TrafficShowComponent;
  let fixture: ComponentFixture<TrafficShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TrafficShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TrafficShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
