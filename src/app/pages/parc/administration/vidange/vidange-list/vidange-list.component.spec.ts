import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VidangeListComponent } from './vidange-list.component';

describe('VidangeListComponent', () => {
  let component: VidangeListComponent;
  let fixture: ComponentFixture<VidangeListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VidangeListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VidangeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
