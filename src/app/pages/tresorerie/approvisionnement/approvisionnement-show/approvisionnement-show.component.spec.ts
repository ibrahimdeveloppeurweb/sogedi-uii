import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovisionnementShowComponent } from './approvisionnement-show.component';

describe('ApprovisionnementShowComponent', () => {
  let component: ApprovisionnementShowComponent;
  let fixture: ComponentFixture<ApprovisionnementShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovisionnementShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovisionnementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
