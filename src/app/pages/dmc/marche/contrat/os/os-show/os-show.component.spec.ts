import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OsShowComponent } from './os-show.component';

describe('OsShowComponent', () => {
  let component: OsShowComponent;
  let fixture: ComponentFixture<OsShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OsShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OsShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
