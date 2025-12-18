import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreDqComponent } from './parametre-dq.component';

describe('ParametreDqComponent', () => {
  let component: ParametreDqComponent;
  let fixture: ComponentFixture<ParametreDqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ParametreDqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ParametreDqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
