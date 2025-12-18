import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimatureListComponent } from './primature-list.component';

describe('PrimatureListComponent', () => {
  let component: PrimatureListComponent;
  let fixture: ComponentFixture<PrimatureListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrimatureListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrimatureListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
