import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VidangeShowComponent } from './vidange-show.component';

describe('VidangeShowComponent', () => {
  let component: VidangeShowComponent;
  let fixture: ComponentFixture<VidangeShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VidangeShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VidangeShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
