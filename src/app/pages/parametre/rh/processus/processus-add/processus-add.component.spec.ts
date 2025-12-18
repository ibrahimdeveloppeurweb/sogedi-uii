import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessusAddComponent } from './processus-add.component';

describe('ProcessusAddComponent', () => {
  let component: ProcessusAddComponent;
  let fixture: ComponentFixture<ProcessusAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcessusAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessusAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
