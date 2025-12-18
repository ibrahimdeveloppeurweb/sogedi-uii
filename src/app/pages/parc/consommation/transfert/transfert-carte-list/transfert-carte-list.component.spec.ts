import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransfertCarteListComponent } from './transfert-carte-list.component';

describe('TransfertCarteListComponent', () => {
  let component: TransfertCarteListComponent;
  let fixture: ComponentFixture<TransfertCarteListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransfertCarteListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransfertCarteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
