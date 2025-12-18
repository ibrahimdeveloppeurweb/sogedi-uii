import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlainteAddComponent } from './plainte-add.component';

describe('PlainteAddComponent', () => {
  let component: PlainteAddComponent;
  let fixture: ComponentFixture<PlainteAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlainteAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlainteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
