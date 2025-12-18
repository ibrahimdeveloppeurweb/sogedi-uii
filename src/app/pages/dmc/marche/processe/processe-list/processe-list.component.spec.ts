import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesseListComponent } from './processe-list.component';

describe('ProcesseListComponent', () => {
  let component: ProcesseListComponent;
  let fixture: ComponentFixture<ProcesseListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcesseListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcesseListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
