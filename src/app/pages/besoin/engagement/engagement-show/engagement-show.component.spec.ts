import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EngagementShowComponent } from './engagement-show.component';

describe('EngagementShowComponent', () => {
  let component: EngagementShowComponent;
  let fixture: ComponentFixture<EngagementShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EngagementShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EngagementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
