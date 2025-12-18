import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrevisionShowComponent } from './prevision-show.component';

describe('PrevisionShowComponent', () => {
  let component: PrevisionShowComponent;
  let fixture: ComponentFixture<PrevisionShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrevisionShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrevisionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
