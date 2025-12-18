import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesseAddComponent } from './processe-add.component';

describe('ProcesseAddComponent', () => {
  let component: ProcesseAddComponent;
  let fixture: ComponentFixture<ProcesseAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcesseAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcesseAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
