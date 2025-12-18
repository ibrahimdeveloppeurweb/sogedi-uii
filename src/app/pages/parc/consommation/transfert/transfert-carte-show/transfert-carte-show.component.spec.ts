import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransfertCarteShowComponent } from './transfert-carte-show.component';

describe('TransfertCarteShowComponent', () => {
  let component: TransfertCarteShowComponent;
  let fixture: ComponentFixture<TransfertCarteShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfertCarteShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfertCarteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
