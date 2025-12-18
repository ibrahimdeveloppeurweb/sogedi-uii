import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessTraitementShowComponent } from './process-traitement-show.component';

describe('ProcessTraitementShowComponent', () => {
  let component: ProcessTraitementShowComponent;
  let fixture: ComponentFixture<ProcessTraitementShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcessTraitementShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessTraitementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
