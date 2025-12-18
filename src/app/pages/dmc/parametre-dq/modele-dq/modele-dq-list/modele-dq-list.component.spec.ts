import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeleDqListComponent } from './modele-dq-list.component';

describe('ModeleDqListComponent', () => {
  let component: ModeleDqListComponent;
  let fixture: ComponentFixture<ModeleDqListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModeleDqListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModeleDqListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
