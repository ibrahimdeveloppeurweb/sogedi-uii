import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NatureListComponent } from './nature-list.component';

describe('NatureListComponent', () => {
  let component: NatureListComponent;
  let fixture: ComponentFixture<NatureListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NatureListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NatureListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
