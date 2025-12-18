import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SerieAddComponent } from './serie-add.component';

describe('SerieAddComponent', () => {
  let component: SerieAddComponent;
  let fixture: ComponentFixture<SerieAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SerieAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SerieAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
