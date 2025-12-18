import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeleDqShowComponent } from './modele-dq-show.component';

describe('ModeleDqShowComponent', () => {
  let component: ModeleDqShowComponent;
  let fixture: ComponentFixture<ModeleDqShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModeleDqShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModeleDqShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
