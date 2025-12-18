import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaingantShowComponent } from './plaingant-show.component';

describe('PlaingantShowComponent', () => {
  let component: PlaingantShowComponent;
  let fixture: ComponentFixture<PlaingantShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlaingantShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaingantShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
