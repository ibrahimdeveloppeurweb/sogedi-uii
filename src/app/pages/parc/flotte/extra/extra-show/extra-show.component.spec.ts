import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraShowComponent } from './extra-show.component';

describe('ExtraShowComponent', () => {
  let component: ExtraShowComponent;
  let fixture: ComponentFixture<ExtraShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ExtraShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ExtraShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
