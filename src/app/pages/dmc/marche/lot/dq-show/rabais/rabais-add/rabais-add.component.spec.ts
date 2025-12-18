import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RabaisAddComponent } from './rabais-add.component';

describe('RabaisAddComponent', () => {
  let component: RabaisAddComponent;
  let fixture: ComponentFixture<RabaisAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RabaisAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RabaisAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
