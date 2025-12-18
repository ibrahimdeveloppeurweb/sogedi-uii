import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BesoinShowComponent } from './besoin-show.component';

describe('BesoinShowComponent', () => {
  let component: BesoinShowComponent;
  let fixture: ComponentFixture<BesoinShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BesoinShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BesoinShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
