import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VidangeAddComponent } from './vidange-add.component';

describe('VidangeAddComponent', () => {
  let component: VidangeAddComponent;
  let fixture: ComponentFixture<VidangeAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VidangeAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VidangeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
