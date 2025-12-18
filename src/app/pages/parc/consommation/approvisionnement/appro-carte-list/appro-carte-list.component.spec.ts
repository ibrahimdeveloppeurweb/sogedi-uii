import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproCarteListComponent } from './appro-carte-list.component';

describe('ApproCarteListComponent', () => {
  let component: ApproCarteListComponent;
  let fixture: ComponentFixture<ApproCarteListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApproCarteListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApproCarteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
