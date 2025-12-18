import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovisionnementListComponent } from './approvisionnement-list.component';

describe('ApprovisionnementListComponent', () => {
  let component: ApprovisionnementListComponent;
  let fixture: ComponentFixture<ApprovisionnementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovisionnementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovisionnementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
