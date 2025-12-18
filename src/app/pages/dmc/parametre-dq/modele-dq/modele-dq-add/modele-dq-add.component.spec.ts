import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeleDqAddComponent } from './modele-dq-add.component';

describe('ModeleDqAddComponent', () => {
  let component: ModeleDqAddComponent;
  let fixture: ComponentFixture<ModeleDqAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModeleDqAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModeleDqAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
