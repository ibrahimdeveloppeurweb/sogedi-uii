import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarqueShowComponent } from './marque-show.component';

describe('MarqueShowComponent', () => {
  let component: MarqueShowComponent;
  let fixture: ComponentFixture<MarqueShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarqueShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarqueShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
