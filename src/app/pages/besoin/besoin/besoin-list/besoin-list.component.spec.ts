import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BesoinListComponent } from './besoin-list.component';

describe('BesoinListComponent', () => {
  let component: BesoinListComponent;
  let fixture: ComponentFixture<BesoinListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BesoinListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BesoinListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
