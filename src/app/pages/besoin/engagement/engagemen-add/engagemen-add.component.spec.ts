import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EngagemenAddComponent } from './engagemen-add.component';

describe('EngagemenAddComponent', () => {
  let component: EngagemenAddComponent;
  let fixture: ComponentFixture<EngagemenAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EngagemenAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EngagemenAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
