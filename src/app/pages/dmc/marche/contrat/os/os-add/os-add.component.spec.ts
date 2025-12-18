import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OsAddComponent } from './os-add.component';

describe('OsAddComponent', () => {
  let component: OsAddComponent;
  let fixture: ComponentFixture<OsAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OsAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OsAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
