import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovisionnementAddComponent } from './approvisionnement-add.component';

describe('ApprovisionnementAddComponent', () => {
  let component: ApprovisionnementAddComponent;
  let fixture: ComponentFixture<ApprovisionnementAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovisionnementAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovisionnementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
