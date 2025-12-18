import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConventionAddComponent } from './convention-add.component';

describe('ConventionAddComponent', () => {
  let component: ConventionAddComponent;
  let fixture: ComponentFixture<ConventionAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConventionAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConventionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
