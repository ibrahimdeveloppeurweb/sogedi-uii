import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessTraitementListComponent } from './process-traitement-list.component';

describe('ProcessTraitementListComponent', () => {
  let component: ProcessTraitementListComponent;
  let fixture: ComponentFixture<ProcessTraitementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcessTraitementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessTraitementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
