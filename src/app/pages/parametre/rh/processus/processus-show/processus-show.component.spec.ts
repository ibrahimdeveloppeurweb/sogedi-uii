import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessusShowComponent } from './processus-show.component';

describe('ProcessusShowComponent', () => {
  let component: ProcessusShowComponent;
  let fixture: ComponentFixture<ProcessusShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcessusShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessusShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
