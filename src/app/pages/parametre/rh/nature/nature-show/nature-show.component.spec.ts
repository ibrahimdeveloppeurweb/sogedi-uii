import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NatureShowComponent } from './nature-show.component';

describe('NatureShowComponent', () => {
  let component: NatureShowComponent;
  let fixture: ComponentFixture<NatureShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NatureShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NatureShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
