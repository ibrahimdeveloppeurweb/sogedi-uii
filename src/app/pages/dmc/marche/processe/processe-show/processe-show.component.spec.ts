import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesseShowComponent } from './processe-show.component';

describe('ProcesseShowComponent', () => {
  let component: ProcesseShowComponent;
  let fixture: ComponentFixture<ProcesseShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcesseShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcesseShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
