import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PagdsShowComponent } from './pagds-show.component';

describe('PagdsShowComponent', () => {
  let component: PagdsShowComponent;
  let fixture: ComponentFixture<PagdsShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PagdsShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PagdsShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
