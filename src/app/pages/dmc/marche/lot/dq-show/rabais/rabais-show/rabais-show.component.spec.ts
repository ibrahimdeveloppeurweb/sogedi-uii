import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RabaisShowComponent } from './rabais-show.component';

describe('RabaisShowComponent', () => {
  let component: RabaisShowComponent;
  let fixture: ComponentFixture<RabaisShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RabaisShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RabaisShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
