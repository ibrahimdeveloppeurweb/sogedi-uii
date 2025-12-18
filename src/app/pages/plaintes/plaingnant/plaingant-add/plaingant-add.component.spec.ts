import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaingantAddComponent } from './plaingant-add.component';

describe('PlaingantAddComponent', () => {
  let component: PlaingantAddComponent;
  let fixture: ComponentFixture<PlaingantAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlaingantAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaingantAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
