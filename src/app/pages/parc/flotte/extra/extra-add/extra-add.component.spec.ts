import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraAddComponent } from './extra-add.component';

describe('ExtraAddComponent', () => {
  let component: ExtraAddComponent;
  let fixture: ComponentFixture<ExtraAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ExtraAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExtraAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
