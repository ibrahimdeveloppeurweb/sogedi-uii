import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessTraitementAddComponent } from './process-traitement-add.component';

describe('ProcessTraitementAddComponent', () => {
  let component: ProcessTraitementAddComponent;
  let fixture: ComponentFixture<ProcessTraitementAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProcessTraitementAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessTraitementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
