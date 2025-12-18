import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransfertCarteAddComponent } from './transfert-carte-add.component';

describe('TransfertCarteAddComponent', () => {
  let component: TransfertCarteAddComponent;
  let fixture: ComponentFixture<TransfertCarteAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfertCarteAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfertCarteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
