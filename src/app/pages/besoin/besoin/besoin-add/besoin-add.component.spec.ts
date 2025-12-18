import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BesoinAddComponent } from './besoin-add.component';

describe('BesoinAddComponent', () => {
  let component: BesoinAddComponent;
  let fixture: ComponentFixture<BesoinAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BesoinAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BesoinAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
