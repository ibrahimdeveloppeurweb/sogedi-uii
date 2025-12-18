import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReleveShowComponent } from './releve-show.component';

describe('ReleveShowComponent', () => {
  let component: ReleveShowComponent;
  let fixture: ComponentFixture<ReleveShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReleveShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReleveShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
